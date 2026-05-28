# Architecture — Web Tool


Overview
- Single-page React app built with Vite for fast development and small static output.

Folder structure
- `web-tool/`
  - `index.html` — app entry
  - `package.json` — scripts & deps
  - `vite.config.js` — Vite config (uses `@vitejs/plugin-react`)
  - `tailwind.config.cjs` — Tailwind + DaisyUI configuration
  - `postcss.config.cjs` — PostCSS config
  - `src/`
    - `main.jsx` — app bootstrap
    - `App.jsx` — top-level layout
    - `components/` — `Header.jsx`, `ToolExample.jsx`
    - `hooks/` — `useLocalStorage.js`
    - `index.css` — Tailwind entry
  - `README.md`, `.gitignore`

Data and state
- Persistence: `localStorage` via `useLocalStorage(key, initial)` hook. Data shape: array of `{ id:number, text:string }`.

Security & privacy
- All data stays in user's browser; export/import is explicit. No analytics or external telemetry.

Deployment
- Static site: build with `vite build`. Deploy to Vercel pointing to `web-tool` as project root (or repository root if `web-tool` is root).
