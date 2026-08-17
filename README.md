# Blue Hour Coffee Roasters

A premium, photography-led 6-page static website built for Blue Hour Coffee Roasters, a fictional small-batch coffee roastery and all-day kitchen on Illawarra Road, Marrickville, NSW.

This project was built to emulate the high-end editorial aesthetics of modern specialty-coffee roasters (e.g., Blue Bottle, Onyx Coffee Lab) focusing on rich typography, dynamic micro-animations, and a highly polished UI.

## Project Structure

The project is built entirely with HTML5, CSS3, and vanilla JS, utilizing absolutely no external frameworks, templates, or build tools.

*   `index.html` — Home page with a premium hero layout, capabilities section, and interactive SVG branding.
*   `about.html` — Our story, sourcing policy, and team profiles.
*   `menu.html` — An elegant menu featuring a dynamic JavaScript category filter and animated SVG "roast curves" that draw themselves on scroll.
*   `gallery.html` — A 4-column asymmetrical masonry gallery featuring a high-end, fully keyboard-accessible custom lightbox with dynamic captions and array navigation.
*   `reviews.html` — Customer reviews and press mentions.
*   `contact.html` — Contact information, an embedded map, and a fully client-side validated form.
*   `css/style.css` — A comprehensive single stylesheet utilizing CSS Grid, CSS Variables for theming (Ink, Paper, Rust), and fluid typography (`clamp()`).
*   `js/main.js` — Vanilla JavaScript handling the mobile navigation, menu filtering, advanced lightbox logic, form validation, and `IntersectionObserver` animations.
*   `assets/` — Directory containing the custom interactive SVG logo, photography, and video loops.

## Technical Details

*   **Semantic HTML**: All markup strictly adheres to standard HTML5 semantic tags (`header`, `main`, `article`, `section`, `nav`, `footer`).
*   **CSS Architecture**: Built using a modern methodology with strict color palettes (`--ink`, `--paper`, `--rust`), CSS Grid (`repeat(4, 1fr)` with spans for editorial layouts), and fluid typography blending `Fraunces`, `Inter`, and `Space Mono`.
*   **Dynamic SVG Integration**: 
    *   The site logo is an inline SVG utilizing `currentColor` for seamless hover state transitions.
    *   Roast profiles use custom SVG paths tied to an `IntersectionObserver` that animates the line drawing as you scroll down the menu.
*   **Accessibility**: 
    *   WCAG AA contrast ratio compliance verified across the curated color palette.
    *   Rigorous use of `aria` attributes (`aria-expanded`, `aria-current`, `aria-hidden`, `aria-live`).
    *   `prefers-reduced-motion` and `forced-colors` respected in the stylesheet.
    *   The custom Lightbox features robust focus trapping and full keyboard navigation (Left/Right Arrows to navigate, Escape to close).
*   **Form Validation**: Custom client-side validation that aggregates errors into an accessible summary block and prevents submission without data transmittal.

## Deployment / Setup

Since this is a fully static site with no build steps or dependencies:
1. Clone or download the repository.
2. Open `index.html` in any modern web browser to view the site locally.
3. For deployment, simply upload the directory to any static hosting service (e.g., GitHub Pages, Netlify, Vercel).
# BlueHour
