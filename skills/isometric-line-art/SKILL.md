---
name: isometric-line-art
description: Design explainer scenes in the Isometric Line Art visual style.
---
# Isometric Line Art

## Renderer

Three.js orthographic line geometry

## Art direction

Maintain an orthographic isometric view. Trace meaningful construction lines in order, then animate the mechanism with the same geometry.

- **Palette.** Paint an opaque navy #0C1726 background on every frame. Use #0F1E31 for front faces, #132741 for top faces, #0D1A2B for side faces, #A8B8C6 for construction lines, and #F6F5EF for primary outlines and text. Use #38D8D2 for active paths and #FFAF65 for active objects. Keep the floor grid faint.
- **Typography.** Use Archivo 700 for ivory sentence-case titles and Courier Prime Bold 700 for tracked uppercase callouts and technical labels. Consult the project's `assets/visuals/style-reference.webp` and use its bundled fonts when available.
- **Geometry.** Use a consistent orthographic isometric camera. Set distinct weights for silhouettes, construction lines, and annotations.
- **Technical detail.** Build line drawings from meaningful edges and assemblies. Expose interior relationships with cutaways or exploded views, and keep labels trackable as components move.
- **Motion.** Trace construction lines in assembly order. After establishing geometry, use the same components to demonstrate actual movement in the mechanism.

## Workflow

Apply this direction to the storyboard and scene implementation. Use the explainer-video skill for timing, playback and export.
