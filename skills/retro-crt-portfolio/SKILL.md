---
name: retro-crt-portfolio
description: Build or adapt an interactive design portfolio as a retro CRT television room, with tactile disc spines, a perspective CD archive, channel guide, and project-image reader. Use when a user requests a vintage TV, optical-disc, physical-media, or nostalgic game-console portfolio/showcase rather than a generic portfolio page.
---

# Retro CRT Portfolio

Turn a collection of design projects into an interactive exhibition rather than a dashboard. The television is the main focal point; the physical discs are meaningful project entrances.

## Workflow

1. Identify the supplied project groups, cover images, ordered project pages, language, and any optional authorized PDF or audio. Ask only for missing information that materially changes the output. Use the neutral sample content if the user is prototyping.
2. Copy **the contents** of `assets/starter/` to a new project directory. Keep the original project untouched unless the user specifically requests editing it. The starter is dependency-free HTML, CSS, JavaScript and local SVG art, not a hosted application.
3. Replace the example entries in `content.js` with the user's own project groups. Copy only assets needed for those entries into the new project's `media/`; remove unused sample files. Read [content-schema.md](references/content-schema.md) for configuration and image handling.
4. Retain the intentional mechanics: CRT screen, disc spines, three-dimensional archive, open case, load channel, program guide, image reader and lightbox. Mobile uses a true landscape inner viewport, visually rotated when the phone is upright; pointer interactions remain mapped in its own frame. For design choices, richer project-specific experiences and detailed implementation checks, read [design-system.md](references/design-system.md).
5. Keep the room art, artwork, and interface legible at first paint. Use relative local assets, lightweight covers or placeholders, lazy-load detailed pages; do not bundle unrelated source files, hidden private data, unsupported audio, or a full original portfolio just to show a thumbnail.
6. Test through `index.html` from a local static HTTP server: inspect the actual room, click a spine, load its channel, open project pages, swipe the archive, check Escape/back, and verify phone upright and landscape layouts. Confirm the standalone build works without external network requests. Test any optional PDF or audio only with supplied, authorized material.

## Publication and privacy

A reusable template and an individual's live portfolio are different artifacts. Before publishing a template, remove the actual person's names, photos, contact details, résumé, portfolio PDF, personalized artwork, original private source paths, and audio. This includes embedded base64 previews, image metadata, alt text, filenames and unused files. Use neutral original geometric art for examples. Never publish user-provided assets unless the user has approved that audience and the specific material; verify the final public tree. Keep the original site independently intact.

Only show a PDF-download control when a public PDF is supplied. The cassette radio accepts local tracks the owner has the right to share; leave it silent when none are supplied. Do not create or source someone else's recordings as filler.
