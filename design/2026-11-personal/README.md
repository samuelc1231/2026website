# Selected Website Direction

The user selected the Personal Letter concept on November 1, 2026 as the direction for the next website revamp.

Reference: [Selected layout](selected-layout.png).

## Preserve in Implementation

- One centered reading column with header, prose, image and footer aligned.
- Compact navigation: Samuel Cheng, Writing, Projects.
- Original introduction block: Georgia serif role headline and system sans-serif paragraphs, including the existing biography. The user supplied the original homepage screenshot as the final typography and copy reference.
- Understated LinkedIn and Email links.
- One wide image gallery beneath the introduction, without a card wrapper. The user requested multiple garden scenes to browse on November 1, 2026.
- White page, charcoal text, generous spacing, restrained visual detail.
- Keep dedicated Writing and Projects routes and server-side Notion integration.
- Treat mockup copy as proposed copy, not verified biography or final implementation.

The selected layout is implemented in the website source, with a manual gallery containing the nine garden images (options 4-12). The homepage opens on the first-snow image. The gallery supports buttons, keyboard navigation and native touch/trackpad scrolling; it never autoplays. At the user's request, no place names or AI-generation credit line appear on the page; only the image counter and arrows are shown. Image provenance and generation prompts remain recorded here. Source is published through the repository's GitHub/Vercel workflow.

## Gallery Captions

The final caption treatment is a right-aligned counter (01 / 09) and previous/next arrow buttons. Images retain descriptive alternative text and numbered accessible slide labels. No fictional place names are used in the current implementation.

## Image Options

1. [Folded Light](images/01-folded-light.png): brushed metal ribbon and optical prism. Closest to the selected mockup.
2. [Material Intelligence](images/02-material-intelligence.png): silicon wafer and glass slabs. Strongest technology connection.
3. [A Place to Think](images/03-a-place-to-think.png): imagined reading room and garden. A fictional architectural scene, not a travel photograph or a real location claim.

4. [Orbital Garden](images/04-orbital-garden.png): a garden pavilion in a fictional space habitat overlooking Earth.
5. [The First Snow](images/05-the-first-snow.png): a Japanese garden at the transition from autumn to winter, with red maple leaves and fresh snow.
6. [The Living Laboratory](images/06-the-living-laboratory.png): a garden research pavilion with integrated solar glass, switchable glazing, and a compact robotics workbench.

7. [Lunar Courtyard](images/07-lunar-courtyard.png): a garden habitat on the Moon with a distant view of Earth.
8. [Orbital Wintergarden](images/08-orbital-wintergarden.png): a long garden library and reflecting pool in orbit.
9. [Autumn Rain](images/09-autumn-rain.png): red and gold Japanese maples after rain.
10. [Winter Stillness](images/10-winter-stillness.png): a snow-covered courtyard with a bare maple and evergreen pine.
11. [Botanical Workshop](images/11-botanical-workshop.png): a garden studio with a compact robotics workbench.
12. [Glasshouse After Rain](images/12-glasshouse-after-rain.png): a smart-glass pavilion framing a fern garden and water channel.

All twelve are generated images, created using the built-in image generation tool. Original outputs are retained. Full generation prompts are recorded in prompts.md for options 1-3, garden-prompts.md for options 4-6, and additional-garden-prompts.md for options 7-12. The Personal Letter layout remains the chosen design direction. Optimized WebP copies of options 4-12 are in public/gardens/.

## Verification

Browser checks cover all nine images, previous/next boundaries, keyboard navigation, native touch swiping, reduced-motion navigation, resize preservation, and navigation away and back. No horizontal page overflow was found at 1440px, 390px, or 320px. Screenshots are saved in previews/.

