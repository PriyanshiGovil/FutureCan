# Frontend Contribution Guide

This guide explains how to work on the React + Vite frontend, our standard folder structure, coding conventions, and how to integrate with the backend.

Key files:
- Frontend entry: [frontend/src/main.jsx](../frontend/src/main.jsx)
- Root app: [frontend/src/App.jsx](../frontend/src/App.jsx)
- API client: [frontend/src/api.js](../frontend/src/api.js) (exports [`fetchTest`](../frontend/src/api.js))
- Vite config: [frontend/vite.config.js](../frontend/vite.config.js)
- Tailwind CSS entry: [frontend/src/index.css](../frontend/src/index.css)
- Backend server: [backend/index.js](../backend/index.js)
- Backend env: [backend/.env](../backend/.env)
- Frontend package: [frontend/package.json](../frontend/package.json)
- Backend package: [backend/package.json](../backend/package.json)

## Prerequisites
- Node.js LTS (>= 20)
- pnpm or npm (use one consistently; examples use npm)
- VS Code recommended

## Getting started
1. Install dependencies:
   - Frontend:
     - `cd frontend && npm install`
   - Backend:
     - `cd ../backend && npm install`
2. Run locally:
   - Terminal 1 (backend): `cd backend && npm run dev`
   - Terminal 2 (frontend): `cd frontend && npm run dev`
3. Open http://localhost:5173 and confirm the message from the backend shows in the UI.

The backend runs on port 3000 and serves “Smart Waste API is running 🚀” from [backend/index.js](../backend/index.js). The frontend reads it via [`fetchTest`](../frontend/src/api.js).

## Standard folder structure (frontend)
Adopt a feature-first, predictable structure:

```
frontend/
  src/
    app/                 # app-level composition (providers, root layout)
    routes/              # route definitions and layouts
    pages/               # page-level components (1 per route)
    features/            # feature modules (self-contained)
      <featureName>/
        components/
        hooks/
        api.js
        index.jsx        # feature entry
    components/          # shared UI components
    hooks/               # shared hooks
    lib/                 # utilities, helpers, configs
    styles/              # global styles or design tokens
    assets/              # images, icons
    api/                 # HTTP client and API modules (shared)
      client.js          # axios instance
      <domain>.js
    App.jsx              # root app shell
    main.jsx             # entry
    index.css            # Tailwind entry
```

Notes:
- React components: PascalCase file names (e.g., `UserCard.jsx`).
- Hooks: `useXxx.js`.
- One component per file unless tightly coupled.
- Keep pages thin; push logic into features/components.

## Coding conventions
- Language: React 19 with JSX.
- Styling: Tailwind CSS (see [frontend/src/index.css](../frontend/src/index.css)). Prefer utility classes over ad-hoc CSS.
- Linting: ESLint is configured (see [frontend/eslint.config.js](../frontend/eslint.config.js)). Run `npm run lint` before PRs.
- Imports: Prefer relative within a feature; avoid deep relative traversals by grouping code by feature.

## API usage
- Use a single Axios instance.
- Current client: [frontend/src/api.js](../frontend/src/api.js) (baseURL: `http://localhost:3000`).
- Recommended: move to `src/api/client.js` and read base URL from env:
  - Add to `frontend/.env` (create if missing):
    - `VITE_API_BASE_URL=http://localhost:3000`
  - Then create `src/api/client.js` with an axios instance using `import.meta.env.VITE_API_BASE_URL`.
  - Keep endpoint functions close to features (e.g., `features/users/api.js`) that import the shared client.

Example usage (today):
```js
import { fetchTest } from '../api';
const res = await fetchTest();
```

## Routing
- Library: `react-router-dom` v7.
- Keep route declarations in `src/routes/` and page components in `src/pages/`.
- Example pattern:
  - `src/routes/index.jsx` defines the router (layouts + routes).
  - `src/pages/Home.jsx` is the page component.
  - `App.jsx` renders the router provider.

## Adding a new page (example)
1. Create a page component in `src/pages/Dashboard.jsx`.
2. Add a route in `src/routes/index.jsx` pointing to the page.
3. Keep page-level data fetching minimal; push data logic into a feature module if it grows.

## Git workflow
- Branches:
  - `main`: production-ready
  - `feat/<name>`: new features
  - `fix/<name>`: bug fixes
  - `chore/<name>`: tooling, deps
- Commits: Conventional Commits
  - `feat: add dashboard page`
  - `fix: correct API baseURL`
  - `chore: update eslint config`
- PRs:
  - Small, focused, and linked to an issue/task.
  - Include screenshots for UI changes.
  - Ensure `npm run lint` passes and the app builds with `npm run build`.

## Performance and DX tips
- Co-locate feature code to reduce import complexity.
- Prefer composition over context for local state.
- Memoize expensive components/hooks selectively.
- Avoid committing large assets; place in `public/` or `assets/` and optimize.

## Do not commit
- Secrets or tokens.
- Local build artifacts (`dist/` is ignored).
- Node modules (already ignored).

## Troubleshooting
- CORS errors: ensure backend is running on port 3000 with CORS enabled (see [backend/index.js](../backend/index.js)).
- 404s from API: verify base URL in [`src/api.js`](../frontend/src/api.js) or your env config.
- Styles not applied: ensure Tailwind import exists in [frontend/src/index.css](../frontend/src/index.css) and plugin is loaded in [frontend/vite.config.js](../frontend/vite.config.js).

## Roadmap (frontend)
- Move API base URL to env (`VITE_API_BASE_URL`).
- Create `src/routes/index.jsx` and migrate routing from [`App`](../frontend/src/App.jsx).
- Introduce `src/api/client.js` and domain-specific API modules.
- Add basic tests (Vitest + React Testing Library) for components/pages.