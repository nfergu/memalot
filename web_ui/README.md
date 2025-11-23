# Memalot Web UI

A React-based web application for viewing Memalot memory leak reports.

## Overview

The Memalot Web UI provides a user-friendly interface to view and browse memory leak detection reports. It displays the same information as the `memalot list` CLI command but in a modern web application with an interactive table interface.

## Features

- **Report List View**: Browse all available memory leak reports in a table
- **Pagination**: Navigate through reports with 30 items per page
- **Detailed Information**: View report ID, iteration count, start time, entrypoint, and arguments
- **Modern UI**: Dark theme interface inspired by the Memalot CLI color scheme
- **Responsive Design**: Works on desktop and tablet devices
- **Real-time Updates**: Refresh to see new reports as they are generated

## Architecture

The web application follows best practices for separation of concerns:

### Directory Structure

```
web_ui/
├── public/              # Static assets
│   └── index.html      # HTML template
├── src/
│   ├── components/     # React components
│   │   ├── Header.tsx
│   │   ├── ReportsTable.tsx
│   │   ├── LoadingSpinner.tsx
│   │   ├── ErrorMessage.tsx
│   │   └── index.ts
│   ├── services/       # API services
│   │   └── api.ts
│   ├── styles/         # Design system
│   │   ├── colors.ts
│   │   ├── typography.ts
│   │   ├── spacing.ts
│   │   ├── theme.ts
│   │   └── index.ts
│   ├── types/          # TypeScript type definitions
│   │   └── Report.ts
│   ├── App.tsx         # Main application component
│   ├── index.tsx       # Application entry point
│   └── index.css       # Global styles
├── package.json
├── tsconfig.json
└── README.md
```

### Design System

The application includes a well-structured design system with:

- **Colors**: Centralized color palette matching the CLI theme (`styles/colors.ts`)
- **Typography**: Font families, sizes, weights, and line heights (`styles/typography.ts`)
- **Spacing**: Consistent spacing values for margins and padding (`styles/spacing.ts`)
- **Theme**: Combined design tokens for easy access (`styles/theme.ts`)

This structure ensures consistency across the application and makes it easy to extend with new features.

## Prerequisites

**For End Users:**
- **Python**: Version 3.10 or higher
- **Memalot**: With web dependencies (`pip install memalot[web]`)

**For Developers (if building from source):**
- **Node.js**: Version 16 or higher
- **npm**: Version 7 or higher (usually comes with Node.js)
- **Python**: Version 3.10 or higher

## Installation

### For End Users

Simply install Memalot with web dependencies:

```bash
pip install memalot[web]
```

The web UI is pre-built and included. No Node.js required!

### For Developers

If you're developing the web UI:

1. **Install Memalot with web dependencies:**
   ```bash
   pip install -e ".[web]"
   ```

2. **Install frontend dependencies:**
   ```bash
   cd web_ui
   npm install
   ```

3. **Build the web UI (for packaging):**
   ```bash
   python3 build_web_ui.py
   ```

## Running the Application

### For End Users (Production Mode)

Simply run:

```bash
memalot web
```

This will:
- Start the web server
- Serve the pre-built React application
- Automatically open your browser

Customize host/port if needed:

```bash
memalot web --host 0.0.0.0 --port 8000
```

Specify a custom report directory:

```bash
memalot web --report-directory /path/to/reports
```

### For Developers (Development Mode)

During development, run the backend and frontend separately for hot-reload:

**Terminal 1 - Backend:**
```bash
memalot web
```

**Terminal 2 - Frontend:**
```bash
cd web_ui
npm start
```

This opens the dev server at `http://localhost:3000` with hot-reload enabled. The frontend proxies API requests to the backend on port 8080.

## Building for Production

To create an optimized production build:

```bash
cd web_ui
npm run build
```

This creates a `build/` directory with optimized static files that can be served by any web server.

To serve the production build locally for testing:

```bash
npm install -g serve
serve -s build
```

## API Endpoints

The backend provides the following REST API endpoints:

### GET /api/reports

Returns a paginated list of available report summaries.

**Query Parameters:**
- `page` (optional): Page number (1-indexed), default: 1
- `page_size` (optional): Number of items per page (max 100), default: 30

**Response:**
```json
{
  "reports": [
    {
      "reportId": "abc1-2def",
      "entrypoint": "/path/to/script.py",
      "arguments": ["arg1", "arg2"],
      "startTime": "2024-01-15T10:30:00Z",
      "iterationCount": 5
    }
  ],
  "total": 150,
  "page": 1,
  "pageSize": 30,
  "totalPages": 5
}
```

### GET /api/health

Health check endpoint.

**Response:**
```json
{
  "status": "healthy"
}
```

## Development

### Adding New Features

The application is structured to accommodate growth:

1. **New Components**: Add to `src/components/`
2. **New API Calls**: Add to `src/services/api.ts`
3. **New Types**: Add to `src/types/`
4. **Style Updates**: Modify files in `src/styles/`

### Code Style

- Use TypeScript for type safety
- Follow React functional component patterns with hooks
- Use inline styles with the theme system for consistency
- Document components with JSDoc comments

## Troubleshooting

### Backend Connection Issues

If the frontend cannot connect to the backend:

1. Ensure the backend is running (`memalot web`)
2. Check that the backend is on port 8080 (or update `proxy` in `package.json`)
3. Check browser console for CORS errors

### No Reports Displayed

If no reports are shown:

1. Verify that you have generated reports using Memalot's monitoring features
2. Check the default report directory: `~/.memalot/reports`
3. Use `memalot list` in the CLI to verify reports exist
4. Check the browser console and network tab for errors

### Port Already in Use

If port 3000 or 8080 is already in use:

- For frontend: The React development server will prompt you to use a different port
- For backend: Use `memalot web --port <different-port>` and update the `proxy` setting in `package.json`

## License

This web UI is part of the Memalot project and is licensed under the Apache License 2.0.

