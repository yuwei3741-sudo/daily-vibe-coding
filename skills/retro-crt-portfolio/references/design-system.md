# Physical-media design system

## Art direction

- An early-2000s analog study room: dark desaturated blue-green wall, warm desk, visible conduit, equipment casing and understated amber status lights. The scene is one cohesive composition, not a collage of retro UI decorations. The supplied room SVG is original neutral geometry and can be swapped for authorized scene art.
- The TV is the visual center. An actual live screen is aligned over the CRT glass. In `style.css`, `.screen` is positioned in percentages of the 1600×900 room; if replacing the room art, align it to the new screen corners at the reference size first.
- Mechanical hierarchy: a click on the shelf selects a thin disc spine; the jewel case opens, then the disc loads a project channel. In the large archive the centered case has priority, other cases tilt and recede. The case is not a giant rectangular flat card.
- The program guide, radio and help controls use dark tactile metal, restrained yellow accents, and corner marks. Avoid gratuitous warning strips, excessive neon, repeated captions or bright panels competing with the artwork.
- Restrained typography: readable category labels, consistent channel IDs, and text only when it explains a project or control. Keep user work visually prominent. Do not add boilerplate copy or statistics to the project itself.

## Extend without losing usability

The starter uses a generic project reader. If the supplied work benefits from an interactive modality, build that into the selected channel (for example a garment rack with front/back turn, editorial page stack, or spatial plan/render tabs). Keep a direct "view original" path and preserve the supplied art. Don't invent visual work or client claims for the portfolio owner.

Mobile: the outer shell gives the inner experience a landscape logical 1120×630 viewport. Rotate the iframe 90° when holding the phone upright; real landscape does not rotate. This avoids incorrect pointer coordinates from rotating individual DOM elements. Keep safe-area inset handling, scale-to-fit, and the same source of truth for both layouts.

## QA that matters

1. Check intended aspect at desktop 1366×768, landscape 844×390, portrait 390×844. The TV, shelves and archive should not be cropped. Guide and artwork reader controls must remain reachable.
2. Click each kind of entrance: TV, individual spine, archive case, guide. Verify correct channel and back behavior; test keyboard and pointer. Do not replace a physical interaction with a dead decorative screenshot.
3. Simulate a slow connection or unavailable cover image. Keep the room visible immediately; lazy-load large work pages after entry. Stop idle expensive rendering, and honor reduced motion.
4. When updating a live portfolio, test the current source with owner-approved assets before publishing. In an anonymous template verify all content including media and metadata, avoid reusing personal work or recordings. Check the optional audio and PDF only if configured.
