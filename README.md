# HOPE Dispatch Services

The HOPE Dispatch Services platform, organized as a frontend and backend workspace.

## Getting started

```sh
npm install
npm run dev
```

The public website runs at `http://localhost:5173`. Start the API in a second terminal:

```sh
npm run dev:backend
```

The API runs at `http://localhost:3001`; the frontend proxies `/api` requests to it. Check `http://localhost:5173/api/health` to verify the local connection.

## Scripts

- `npm run dev` starts the frontend.
- `npm run dev:backend` starts the API with watch mode.
- `npm run typecheck` checks both workspaces.
- `npm run build` type-checks and builds both workspaces.
- `npm run preview` serves the production frontend build locally.
- `npm run start:backend` starts the built API.

## Structure

- `frontend/` contains the Vite, React, TypeScript, and Tailwind website.
- `backend/` contains the Express and TypeScript API.

The backend is an API foundation only: persistence, authentication, hospital workspaces, dispatch workflows, and audit history have not been implemented yet.
