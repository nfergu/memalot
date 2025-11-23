"""
A FastAPI web server that serves the Memalot report data via REST API.
"""

import os
from pathlib import Path
from typing import List

from fastapi import FastAPI, Query
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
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


def _get_static_dir() -> Path | None:
    """
    Gets the directory containing the built web UI static files.

    Returns:
        The path to the static directory, or None if it doesn't exist.
    """
    package_dir = Path(__file__).parent
    static_dir = package_dir / "web_ui_build"
    
    if static_dir.exists():
        return static_dir
    
    return None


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

    reader = get_report_reader(report_directory=Path(report_directory) if report_directory else None)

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


def start_server(
    host: str = "127.0.0.1", port: int = 8080, report_directory: str | None = None
) -> None:
    """
    Starts the FastAPI web server using uvicorn.

    Args:
        host: The host to bind to.
        port: The port to bind to.
        report_directory: The directory containing report data. If None, uses the default directory.
    """
    import uvicorn

    app = create_app(report_directory=report_directory)
    uvicorn.run(app, host=host, port=port)


if __name__ == "__main__":
    start_server()

