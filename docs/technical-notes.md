# Technical notes

- Rendering uses a fixed 960×600 Canvas coordinate system and scales responsively with CSS.
- Gameplay state is kept in one plain JavaScript object.
- The animation loop uses `requestAnimationFrame` and caps frame delta to avoid large simulation jumps after tab switching.
- Gameplay modules are native ES modules; no bundler or third-party runtime is required.
- GitHub Pages can publish the repository root.