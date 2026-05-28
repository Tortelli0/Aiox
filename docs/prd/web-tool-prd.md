# PRD — Developer Quick Notes Tool


Purpose
- Tiny developer-facing utility to capture short notes/snippets persisted in the browser using `localStorage`.

Scope (MVP)
- Add, remove and persist notes.
- Export/import notes JSON.
- Mobile responsive, themeable UI (light/dark via DaisyUI).

Success criteria
- User can add/remove notes and they persist after reload.
- Export/import produces/consumes a JSON array of note objects.
- Project builds with `npm run build` and deploys to Vercel (output `dist`).

Constraints
- Client-only: no backend, no external storage — data is local to user's browser.
