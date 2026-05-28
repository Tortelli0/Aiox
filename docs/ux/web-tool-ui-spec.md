# UI Spec — Web Tool


Overview
- Single responsive view with header, main content card and footer. Focus on fast data entry and minimal friction.

Layout
- Header: left-aligned title, right actions (Docs, Sign in placeholder).
- Main: center card with input row, export/import controls, list of notes.
- Footer: small attribution.

Components & behavior
- `Header`:
	- `title` on left, actions on right.
- `ToolExample`:
	- Input field with placeholder and `Add` button.
	- Export JSON button (downloads `webtool-notes.json`).
	- Import button (file select, validates JSON array).
	- Notes list: each item shows text and `Remove` button.
	- Item count shown near controls.

Accessibility
- Inputs have `aria-label` and buttons are keyboard-focusable.
- Ensure color contrast via DaisyUI themes.

Responsive behavior
- Card width constrained to `max-w-4xl`; on mobile the layout stacks and input fills width.

Edge cases
- Import: invalid JSON shows alert and leaves data unchanged.
- Export: produces formatted JSON for readability.
