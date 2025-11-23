# Web UI Architecture

This document describes the architecture and design decisions for the Memalot Web UI.

## Overview

The Memalot Web UI is a React-based single-page application (SPA) that provides a user-friendly interface for viewing memory leak reports. It follows a client-server architecture with a Flask backend API and a React frontend.

## Architecture Components

### Backend (Python/FastAPI)

**Location**: `src/memalot/web_server.py`

The backend is a FastAPI application that serves the report data via REST API. Key features:

- **Modern and fast**: Uses FastAPI for high performance and automatic API documentation
- **Type-safe**: Leverages Pydantic models for request/response validation
- **Minimal dependencies**: Only requires FastAPI and uvicorn
- **Reuses existing code**: Leverages the existing `ReportReader` infrastructure
- **CORS enabled**: Allows the frontend to make requests during development
- **Auto-generated docs**: Available at `/docs` (Swagger UI) and `/redoc` (ReDoc)
- **Extensible**: Easy to add new endpoints as the application grows

#### API Endpoints

- `GET /api/reports` - Returns a list of all report summaries
- `GET /api/health` - Health check endpoint

### Frontend (React/TypeScript)

**Location**: `web_ui/src/`

The frontend is a React application built with TypeScript, using functional components and hooks.

#### Directory Structure

```
src/
├── components/         # Reusable UI components
├── services/          # API service layer
├── styles/            # Design system (colors, typography, spacing)
├── types/             # TypeScript type definitions
├── App.tsx            # Main application component
├── index.tsx          # Application entry point
└── index.css          # Global styles
```

#### Key Design Decisions

1. **TypeScript**: Provides type safety and better developer experience
2. **Functional Components**: Modern React best practices with hooks
3. **Inline Styles**: Uses a theme-based approach for consistency
4. **No UI Framework**: Keeps dependencies minimal while maintaining full control
5. **Separation of Concerns**: Clear separation between components, services, and styles

## Design System

The application includes a comprehensive design system located in `src/styles/`:

### Colors (`colors.ts`)

Defines the color palette inspired by the CLI theme:
- Primary colors (yellow, cyan, magenta, blue, green, red)
- Semantic colors (success, warning, error, info)
- Memory-specific colors (increase, decrease, absolute)
- Text, background, and border colors
- Table-specific colors

### Typography (`typography.ts`)

Defines typography system:
- Font families (body, heading, monospace)
- Font sizes (xs through 4xl)
- Font weights
- Line heights

### Spacing (`spacing.ts`)

Consistent spacing values from xs (4px) to 3xl (64px).

### Theme (`theme.ts`)

Combines all design tokens and adds:
- Border radius values
- Shadow values
- Transition timings

## Component Architecture

### Header Component

Simple header displaying the application title and subtitle.

### ReportsTable Component

Main component for displaying report data in a table format:
- Displays report ID, iterations, start time, entrypoint, and arguments
- Row hover effects for better UX
- Empty state handling
- Responsive design

### LoadingSpinner Component

Displays a loading indicator while fetching data.

### ErrorMessage Component

Displays error messages with an optional retry button.

### App Component

Main application component that:
- Manages application state (reports, loading, error)
- Fetches data from the API
- Renders appropriate components based on state

## Data Flow

1. **App Component** loads and calls `fetchReports()` from the API service
2. **API Service** makes HTTP request to backend
3. **Backend** reads reports using existing `ReportReader` infrastructure
4. **Backend** returns JSON response
5. **Frontend** updates state and renders **ReportsTable**

## Extensibility

The architecture is designed to support future growth:

1. **Adding New Endpoints**: Simply add new routes to `web_server.py`
2. **Adding New Components**: Create in `src/components/` and export from `index.ts`
3. **Adding New API Calls**: Add functions to `src/services/api.ts`
4. **Adding New Types**: Define in `src/types/`
5. **Styling Updates**: Modify design system files in `src/styles/`

## Future Enhancements

Potential areas for expansion:

1. **Report Details View**: Click on a report to see full details
2. **Filtering and Sorting**: Add controls to filter and sort reports
3. **Search**: Search reports by ID, entrypoint, etc.
4. **Pagination**: Handle large numbers of reports
5. **Real-time Updates**: WebSocket support for live updates
6. **Data Visualization**: Charts and graphs for leak trends
7. **Export**: Download reports in various formats

## Development Workflow

### Running Locally

1. Start backend: `memalot web`
2. Start frontend: `cd web_ui && npm start`

### Building for Production

```bash
cd web_ui
npm run build
```

This creates an optimized production build in `web_ui/build/`.

## Dependencies

### Backend

- FastAPI >= 0.104.0
- uvicorn[standard] >= 0.24.0

### Frontend

- React 18.2.0
- TypeScript 4.9.5
- react-scripts 5.0.1

## Browser Support

The application supports modern browsers:
- Chrome (last version)
- Firefox (last version)
- Safari (last version)
- Edge (last version)

## Performance Considerations

- **Minimal Dependencies**: Keeps bundle size small
- **Code Splitting**: Ready for route-based code splitting
- **Inline Styles**: No CSS parsing overhead
- **Memoization**: Components can be optimized with React.memo if needed

## Security Considerations

- **CORS**: Properly configured for development and production
- **No Authentication**: Currently assumes trusted environment
- **Input Validation**: Backend validates all inputs

For production deployments, consider adding:
- Authentication/authorization
- HTTPS enforcement
- Rate limiting
- Content Security Policy headers

