# Blue Hour Coffee Roasters — UI/UX & Design System Documentation

This document outlines the core UI/UX decisions, brand guidelines, and interaction design principles implemented in the Blue Hour Coffee Roasters website. This can be directly referenced or adapted for the ICT726 assignment report.

## 1. Design Philosophy & Aesthetic
The site abandons the standard "local cafe" template in favor of a **premium, photography-led, editorial aesthetic**. Inspired by top-tier specialty roasters (e.g., Onyx Coffee Lab, Blue Bottle, La Cabra), the design embraces "quiet luxury"—utilizing generous whitespace, strict grid alignment, and highly deliberate typography rather than noisy graphics or gimmicks. It reflects the precision and craft of small-batch coffee roasting.

## 2. Color Palette
The color system is highly constrained to ensure brand consistency across all pages. It avoids pure black and white in favor of warmer, tactile tones.

*   **`--paper` (`#f5efe4`)**: The background foundation. A warm, tactile off-white that resembles unbleached coffee filters, sourdough flour, or kraft paper bags. It reduces eye strain compared to harsh `#ffffff`.
*   **`--ink` (`#1c1712`)**: The primary text, heavy borders, and default icon color. A deep, warm espresso-black. It provides high contrast against the paper background while feeling warmer than `#000000`.
*   **`--rust` (`#a8461f`)**: The primary brand accent. A muted, earthy terracotta/brick red. Used strategically for interactive states (link hovers, active buttons), section labels, and the SVG roast curves.
*   **`--dusk` (`#b98a2e`)**: A secondary accent/gold tone, used very sparingly (such as the rising sun dot in the logo).

## 3. Typography System
A strict three-tier typographic hierarchy is loaded via Google Fonts to separate different types of information visually:

1.  **Display & Headings (`Fraunces`)**: A serif font with slight old-world weight. Used for big, editorial statements (`<h1>`, `<h2>`), menu item names, and the primary "Blue Hour" logo text. It conveys heritage, craft, and premium quality.
2.  **Body & Descriptions (`Inter`)**: A hyper-legible, modern sans-serif. Used for paragraphs, addresses, and dense descriptive text to guarantee readability across all screen sizes.
3.  **UI, Labels & Meta (`Space Mono`)**: A technical monospace font. Used for UI controls (buttons, "Close", "Menu"), the "COFFEE ROASTERS" sub-brand text, price tags, and small eyebrows (`.section-label`). It provides an industrial, "roastery-floor" contrast to the elegant serif.

*Implementation Note: The CSS utilizes a fluid typography system via `clamp()`, ensuring font sizes scale perfectly seamlessly between mobile and large desktop displays without needing dozens of media queries.*

## 4. Layout Architecture (UX Grid)
*   **The 4-Column Foundation**: The site's structural backbone relies on CSS Grid, primarily based on a 4-column layout (`repeat(4, 1fr)`). This is highly visible in the unified Site Footer and the Gallery.
*   **Asymmetrical Editorial Grid**: The `gallery.html` page abandons a boring square grid for a dynamic, asymmetrical masonry layout. Specific thumbnails span two columns and two rows, breaking up the rhythm and creating a layout that feels like a high-end magazine spread.
*   **Mathematical Spacing**: Whitespace is not random. It strictly adheres to CSS variables (`--space-xs` through `--space-xl`) to maintain a flawless vertical rhythm down the page.

## 5. Micro-Interactions & Animation (UX)
Animations are used to enhance the premium feel, not to distract.

*   **Deliberate Hover Physics**: Interactive elements (thumbnails, buttons) do not snap instantly. They utilize custom `cubic-bezier` timing functions (`transition: transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);`) to create a smooth, weighty, and luxurious ramp-up effect on hover.
*   **Data-Driven Roast Curves**: On the Menu page, the SVG "roast profile" lines for each coffee are hooked into a JavaScript `IntersectionObserver`. As the user scrolls down the page, the SVG paths dynamically "draw" themselves (animating the `stroke-dashoffset`). This creates a delightful moment of discovery that requires zero user input.
*   **The Interactive SVG Branding**: The header logo is an inline `<svg>` rather than an `.img`. Because it is inline, it uses `currentColor`. When a user hovers over the logo, the entire graphic (text and icon strokes) seamlessly fades from `--ink` to `--rust`, behaving exactly like a standard text link and reinforcing that it is a clickable home button.

## 6. Accessibility & Usability (A11y)
The site is built with strict adherence to modern accessibility standards:

*   **WCAG Contrast Compliance**: The color palette guarantees that all `--ink` and `--rust` text on the `--paper` background passes WCAG AA contrast requirements.
*   **Keyboard Navigation**: The custom JavaScript Lightbox in the gallery is fully operable via keyboard. Users can navigate images using the `ArrowLeft` and `ArrowRight` keys, and close the modal using `Escape`.
*   **Focus Trapping & ARIA**: When the lightbox or mobile menu opens, focus is managed correctly. The site makes extensive use of `aria-expanded`, `aria-hidden`, and `aria-live` attributes to ensure screen readers understand the state of the UI at all times. All SVGs that are purely decorative are hidden from screen readers.
