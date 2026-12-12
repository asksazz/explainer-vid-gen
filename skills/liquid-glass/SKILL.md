---
name: liquid-glass
description: Design explainer scenes in the Liquid Glass visual style.
---
# Liquid Glass

## Renderer

WebGL refraction shaders

## Art direction

Render the background to a texture and offset sampling using lens normals. Keep labels outside warped areas and confine blurred highlights to lens edges.

- **Glass surfaces.** Give lenses visible rims, soft highlights, and localized distortion. Preserve sufficient contrast behind labels and reserve refraction for areas where it draws attention to a meaningful detail.
- **Rendering.** Render background elements to a texture or separate pass before refracting. Use lens normals or displacement fields and keep the same visual hierarchy in any shader fallback.
- **Motion.** Glide lenses between related regions, revealing details as they align. Use overlap and responsive highlights to communicate depth. Hold the revealed detail long enough to read.

## Workflow

Apply this direction to the storyboard and scene implementation. Use the explainer-video skill for timing, playback and export.
