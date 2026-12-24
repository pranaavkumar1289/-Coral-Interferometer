# G0765 — Coral Interferometer
A two-stage, single-screen HTML5 Canvas game. Pilot the atoll-current interferometer, shift two wave-splitters into adjacent lanes, and cancel destructive ripples before the move budget expires.

## Run
No build tools or dependencies are required. Clone the repository and serve its root with a static server:
`python -m http.server 8000` then open `http://localhost:8000`.
Enable GitHub Pages from **Settings → Pages → Deploy from a branch → main / root** to publish.

## Controls
- **← / →** or **A / D** — shift the selected splitter.
- **↑ / ↓** or **W / S** — select splitter A or B.
- **Space** — lock the adjustment.
- **R** — restart the current stage.
- **Mouse** — click a lane on either side to position its splitter.

## Stages
1. **First Resonance:** introductory calm reef with an eight-move budget.
2. **Silent Passage:** ten moves, moving calcifying tide barriers, and a patrolling sentry with an alert meter.

Cancel the current when the splitters occupy adjacent lanes and the phase is in its safe window. Keep the sentry alert below 100%.
