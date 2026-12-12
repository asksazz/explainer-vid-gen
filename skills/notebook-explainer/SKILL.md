---
name: notebook-explainer
description: Produce animated notebook explainers with graph paper, document cards, handwritten annotations, and playful line drawings.
---
# Notebook Explainer

## Renderer

Canvas 2D or SVG with a deterministic JavaScript timeline

## Art direction

Build the explanation on a pale ruled notebook page. Use bold serif statements, small typed headings, off-white document cards, yellow sticky notes, and occasional handwritten arrows or circles. Give diagrams and text time to develop in place.

### Page and composition

- Keep the page texture, faint square grid, and muted red left margin fixed in page coordinates. Paint them inside the renderer so they appear in exported frames.
- Treat the page as a desk. Place document cards, small labels, and notes with generous gaps. Use off-white stock, thin gray edges, subdued shadows, and slight rotations. Keep the large headline dark and high contrast.
- For comparisons, make categories explicit through consistent tab colors and placement. For a process, follow one object through its changes. Use minimal ink doodles, thought bubbles, or checkmarks when they convey a reaction, decision, or result.
- In vertical video, reflow wide comparisons into stacked groups with safe margins. Retain the notebook surface, editorial hierarchy, and palette.

### Typography

- Use Georgia Bold for serif headlines and major conclusions. Use Courier Prime for filenames, code, and small tracked uppercase labels. Use Kalam for handwritten notes and marginal annotations. For longer card copy, use Archivo for legibility.
- Keep large headlines short and use modest text decorations. Reveal readable words in groups. Reserve red ink for the current annotation or takeaway.

### Motion and storytelling

- Open with a familiar object or concrete example, then place related cards on the page. Build each explanation as a visible change: type a heading or line of code, turn it into a formatted example, pass a card between roles, or highlight the difference between two nearly identical objects.
- Stagger card slides, gentle rotations, and soft settling. Reveal code or note text by line or short burst. Animate underline, arrow, and circle strokes by path length. Hold fully written text before the camera or layout moves.
- Match-cut on shared elements and move or resize an existing card to carry the explanation forward. Keep the paper grid steady, with short deliberate pans or push-ins for close reading. Keep camera, handwriting, and transitions on the same clock.
- Draw original topic-specific cards and doodles. Use the sample as a visual and timing reference, with the new topic supplying all content.

## Workflow

Use the explainer-video skill for storyboard approval, playback, audio, and export. Review a finished frame beside the bundled sample frame before delivery.
