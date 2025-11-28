"""
A FastAPI web server that serves the Memalot report data via a REST API.
"""

import os
from pathlib import Path
from typing import List

from fastapi import FastAPI, Query, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse, JSONResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel

from memalot.reports import get_report_reader


class ReportSummaryResponse(BaseModel):
    """
    Response model for a single report summary.
    """

    reportId: str
    entrypoint: str
    arguments: List[str]
    startTime: str
    iterationCount: int


class ReportsListResponse(BaseModel):
    """
    Response model for the list of reports.
    """

    reports: List[ReportSummaryResponse]
    total: int
    page: int
    pageSize: int
    totalPages: int


class HealthResponse(BaseModel):
    """
    Response model for the health check endpoint.
    """

    status: str


class ReportIterationResponse(BaseModel):
    """
    Response model for a single report iteration.
    """

    iterationNumber: int
    startTime: str
    endTime: str
    memoryUsage: dict
    totalLeakedObjects: int


class IterationsListResponse(BaseModel):
    """
    Response model for the list of iterations for a report.
    """

    reportId: str
    iterations: List[ReportIterationResponse]


class TypeSummaryResponse(BaseModel):
    """
    Response model for a type summary.
    """

    objectType: str
    count: int
    shallowSizeBytes: dict | None = None


class ObjectDetailsSummaryResponse(BaseModel):
    """
    Response model for object details summary (without full referrer graph).
    """

    objectTypeName: str
    objectId: int
    objectStr: str
    deepSizeBytes: dict
    referrersChecked: bool
    hasReferrers: bool


class IterationDetailsResponse(BaseModel):
    """
    Response model for a single iteration's detailed information.
    """

    reportId: str
    iterationNumber: int
    startTime: str
    endTime: str
    memoryUsage: dict
    leakSummary: dict
    objectDetailsSummaries: List[ObjectDetailsSummaryResponse]


class ReferrerNodeResponse(BaseModel):
    """
    Response model for a referrer node in the referrer graph.
    """

    id: int
    name: str
    objectId: int
    referentIds: List[int]
    isRoot: bool
    isTarget: bool


class ObjectDetailsResponse(BaseModel):
    """
    Response model for full object details including referrer graph.
    """

    reportId: str
    iterationNumber: int
    objectTypeName: str
    objectId: int
    objectStr: str
    deepSizeBytes: dict
    referrersChecked: bool
    referrerGraph: List[ReferrerNodeResponse] | None = None


def create_app(report_directory: str | None = None) -> FastAPI:
    """
    Creates and configures a FastAPI application for serving Memalot reports.

    Args:
        report_directory: The directory containing report data. If None, uses the default directory.

    Returns:
        A configured FastAPI application instance.
    """
    app = FastAPI(
        title="Memalot API",
        description="API for accessing Memalot memory leak reports",
        version="1.0.0",
    )

    app.add_middleware(
        CORSMiddleware,
        allow_origins=["*"],
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    reader = get_report_reader(
        report_directory=Path(report_directory) if report_directory else None
    )

    @app.get("/api/reports", response_model=ReportsListResponse)
    def list_reports(
        page: int = Query(1, ge=1, description="Page number (1-indexed)"),
        page_size: int = Query(30, ge=1, le=100, description="Number of items per page"),
    ) -> ReportsListResponse:
        """
        Gets a paginated list of report summaries.

        Args:
            page: The page number (1-indexed).
            page_size: The number of items per page (max 100).

        Returns:
            A response containing a paginated list of report summaries.
        """
        summaries = reader.get_report_summaries()
        summaries.sort(key=lambda s: s.metadata.start_time, reverse=True)

        total = len(summaries)
        total_pages = (total + page_size - 1) // page_size if total > 0 else 1

        start_idx = (page - 1) * page_size
        end_idx = start_idx + page_size
        paginated_summaries = summaries[start_idx:end_idx]

        report_list: List[ReportSummaryResponse] = []
        for summary in paginated_summaries:
            report_list.append(
                ReportSummaryResponse(
                    reportId=summary.metadata.report_id,
                    entrypoint=summary.metadata.entrypoint,
                    arguments=summary.metadata.arguments,
                    startTime=summary.metadata.start_time.isoformat(),
                    iterationCount=summary.iteration_count,
                )
            )

        return ReportsListResponse(
            reports=report_list,
            total=total,
            page=page,
            pageSize=page_size,
            totalPages=total_pages,
        )

    @app.get("/api/reports/{report_id}/iterations", response_model=IterationsListResponse)
    def get_report_iterations(report_id: str) -> IterationsListResponse:
        """
        Gets all iterations for a specific report.

        Args:
            report_id: The ID of the report.

        Returns:
            A response containing all iterations for the report.
        """
        try:
            # First get the summary to know how many iterations exist
            summaries = reader.get_report_summaries()
            report_summary = next((s for s in summaries if s.metadata.report_id == report_id), None)
            if not report_summary:
                raise HTTPException(status_code=404, detail=f"Report {report_id} not found")

            # Get all iterations - use the actual count from the summary
            num_iterations = report_summary.iteration_count
            full_report = reader.get_full_report(report_id, num_iterations=num_iterations)
        except ValueError as e:
            raise HTTPException(status_code=404, detail=str(e))

        iteration_list: List[ReportIterationResponse] = []
        for iteration in full_report.iterations:
            # Calculate total leaked objects by summing counts from type summaries
            total_leaked_objects = sum(
                type_summary.count for type_summary in iteration.leak_summary.type_summaries
            )

            # Convert memory usage to dict
            memory_usage_dict = {
                "currentRssBytes": iteration.memory_usage.current_rss_bytes,
                "systemPercentUsed": iteration.memory_usage.system_percent_used,
                "peakRssBytes": iteration.memory_usage.peak_rss_bytes,
                "currentRssDiff": iteration.memory_usage.current_rss_diff,
                "peakRssDiff": iteration.memory_usage.peak_rss_diff,
            }

            iteration_list.append(
                ReportIterationResponse(
                    iterationNumber=iteration.iteration_number,
                    startTime=iteration.start_time.isoformat(),
                    endTime=iteration.end_time.isoformat(),
                    memoryUsage=memory_usage_dict,
                    totalLeakedObjects=total_leaked_objects,
                )
            )

        return IterationsListResponse(
            reportId=report_id,
            iterations=iteration_list,
        )

    @app.get(
        "/api/reports/{report_id}/iterations/{iteration_number}",
        response_model=IterationDetailsResponse,
    )
    def get_iteration_details(report_id: str, iteration_number: int) -> IterationDetailsResponse:
        """
        Gets detailed information for a specific iteration of a report.

        Args:
            report_id: The ID of the report.
            iteration_number: The iteration number.

        Returns:
            A response containing detailed information for the iteration.
        """
        try:
            # First get the summary to know how many iterations exist
            summaries = reader.get_report_summaries()
            report_summary = next((s for s in summaries if s.metadata.report_id == report_id), None)
            if not report_summary:
                raise HTTPException(status_code=404, detail=f"Report {report_id} not found")

            # Get the full report - request all iterations to ensure we get the one we need
            # (get_full_report returns the most recent num_iterations, so we need all of them)
            full_report = reader.get_full_report(
                report_id, num_iterations=report_summary.iteration_count
            )

            # Find the specific iteration
            iteration = next(
                (it for it in full_report.iterations if it.iteration_number == iteration_number),
                None,
            )
            if not iteration:
                raise HTTPException(
                    status_code=404,
                    detail=f"Iteration {iteration_number} not found for report {report_id}",
                )
        except ValueError as e:
            raise HTTPException(status_code=404, detail=str(e))

        # Convert memory usage to dict
        memory_usage_dict = {
            "currentRssBytes": iteration.memory_usage.current_rss_bytes,
            "systemPercentUsed": iteration.memory_usage.system_percent_used,
            "peakRssBytes": iteration.memory_usage.peak_rss_bytes,
            "currentRssDiff": iteration.memory_usage.current_rss_diff,
            "peakRssDiff": iteration.memory_usage.peak_rss_diff,
        }

        # Convert leak summary to dict with type summaries
        type_summaries = []
        for type_summary in iteration.leak_summary.type_summaries:
            shallow_size_dict = None
            if type_summary.shallow_size_bytes is not None:
                shallow_size_dict = {
                    "approxSize": type_summary.shallow_size_bytes.approx_size,
                    "upperBoundKnown": type_summary.shallow_size_bytes.upper_bound_known,
                    "prefix": type_summary.shallow_size_bytes.prefix,
                }
            type_summaries.append(
                {
                    "objectType": type_summary.object_type,
                    "count": type_summary.count,
                    "shallowSizeBytes": shallow_size_dict,
                }
            )

        leak_summary_dict = {
            "iteration": iteration.leak_summary.iteration,
            "typeSummaries": type_summaries,
            "maxTypesInSummary": iteration.leak_summary.max_types_in_summary,
        }

        # Convert object details to summaries (without full referrer graphs)
        object_details_summaries = []
        for obj_details in iteration.object_details_list:
            deep_size_dict = {
                "approxSize": obj_details.deep_size_bytes.approx_size,
                "upperBoundKnown": obj_details.deep_size_bytes.upper_bound_known,
                "prefix": obj_details.deep_size_bytes.prefix,
            }
            has_referrers = (
                obj_details.referrer_graph is not None and len(obj_details.referrer_graph) > 0
            )
            object_details_summaries.append(
                {
                    "objectTypeName": obj_details.object_type_name,
                    "objectId": obj_details.object_id,
                    "objectStr": obj_details.object_str,
                    "deepSizeBytes": deep_size_dict,
                    "referrersChecked": obj_details.referrers_checked,
                    "hasReferrers": has_referrers,
                }
            )

        return IterationDetailsResponse(
            reportId=report_id,
            iterationNumber=iteration.iteration_number,
            startTime=iteration.start_time.isoformat(),
            endTime=iteration.end_time.isoformat(),
            memoryUsage=memory_usage_dict,
            leakSummary=leak_summary_dict,
            objectDetailsSummaries=object_details_summaries,
        )

    @app.get(
        "/api/reports/{report_id}/iterations/{iteration_number}/objects/{object_id}",
        response_model=ObjectDetailsResponse,
    )
    def get_object_details(
        report_id: str, iteration_number: int, object_id: int
    ) -> ObjectDetailsResponse:
        """
        Gets full details for a specific object in an iteration, including referrer graph.

        Args:
            report_id: The ID of the report.
            iteration_number: The iteration number.
            object_id: The object ID.

        Returns:
            A response containing full object details including referrer graph.
        """
        try:
            # First get the summary to know how many iterations exist
            summaries = reader.get_report_summaries()
            report_summary = next((s for s in summaries if s.metadata.report_id == report_id), None)
            if not report_summary:
                raise HTTPException(status_code=404, detail=f"Report {report_id} not found")

            # Get the full report - request all iterations to ensure we get the one we need
            full_report = reader.get_full_report(
                report_id, num_iterations=report_summary.iteration_count
            )

            # Find the specific iteration
            iteration = next(
                (it for it in full_report.iterations if it.iteration_number == iteration_number),
                None,
            )
            if not iteration:
                raise HTTPException(
                    status_code=404,
                    detail=f"Iteration {iteration_number} not found for report {report_id}",
                )

            # Find the specific object details
            obj_details = next(
                (
                    obj
                    for obj in iteration.object_details_list
                    if obj.object_id == object_id
                ),
                None,
            )
            if not obj_details:
                raise HTTPException(
                    status_code=404,
                    detail=f"Object {object_id} not found in iteration {iteration_number} of report {report_id}",
                )
        except ValueError as e:
            raise HTTPException(status_code=404, detail=str(e))

        # Convert deep size to dict
        deep_size_dict = {
            "approxSize": obj_details.deep_size_bytes.approx_size,
            "upperBoundKnown": obj_details.deep_size_bytes.upper_bound_known,
            "prefix": obj_details.deep_size_bytes.prefix,
        }

        # Convert referrer graph to list of nodes
        referrer_nodes = None
        if obj_details.referrer_graph is not None and len(obj_details.referrer_graph) > 0:
            referrer_nodes = []
            for node in obj_details.referrer_graph.graph_nodes:
                referrer_nodes.append(
                    ReferrerNodeResponse(
                        id=node.id,
                        name=node.name,
                        objectId=node.object_id,
                        referentIds=node.referent_ids,
                        isRoot=node.id in obj_details.referrer_graph.root_ids,
                        isTarget=node.id in obj_details.referrer_graph.target_ids,
                    )
                )

        return ObjectDetailsResponse(
            reportId=report_id,
            iterationNumber=iteration_number,
            objectTypeName=obj_details.object_type_name,
            objectId=obj_details.object_id,
            objectStr=obj_details.object_str,
            deepSizeBytes=deep_size_dict,
            referrersChecked=obj_details.referrers_checked,
            referrerGraph=referrer_nodes,
        )

    @app.get("/api/health", response_model=HealthResponse)
    def health_check() -> HealthResponse:
        """
        Health check endpoint.

        Returns:
            A response indicating the service is healthy.
        """
        return HealthResponse(status="healthy")

    # Serve static files for the web UI
    static_dir = _get_static_dir()
    if static_dir:
        # Mount static files
        app.mount("/static", StaticFiles(directory=str(static_dir / "static")), name="static")

        # Serve index.html for the root and any non-API routes
        @app.get("/")
        async def serve_root() -> FileResponse:
            return FileResponse(str(static_dir / "index.html"))

        @app.get("/{full_path:path}")
        async def serve_spa(full_path: str) -> FileResponse:
            # Don't intercept API routes
            if full_path.startswith("api/"):
                return FileResponse(str(static_dir / "index.html"))

            # Try to serve the requested file
            file_path = static_dir / full_path
            if file_path.is_file():
                return FileResponse(str(file_path))

            # Otherwise serve index.html for client-side routing
            return FileResponse(str(static_dir / "index.html"))

    return app


def _get_static_dir() -> Path:
    """
    Gets the directory containing the built web UI static files, or None if the files
    are not available.
    """
    package_dir = Path(__file__).parent
    static_dir = package_dir / "web_ui_build"
    if not static_dir.exists():
        raise RuntimeError("Web UI static files not found.")


def start_server(host: str, port: int = 8080, report_directory: str | None = None) -> None:
    """
    Starts the FastAPI web server using uvicorn.
    """
    import uvicorn

    app = create_app(report_directory=report_directory)
    uvicorn.run(app, host=host, port=port)


if __name__ == "__main__":
    start_server()
