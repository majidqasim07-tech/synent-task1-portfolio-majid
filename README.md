# Majid Qasim: personal portfolio

Synent Technologies Web Development Internship, Task 1.

**Live site:** https://majidqasim07-tech.github.io/synent-task1-portfolio-majid/

## Features
- Header navigation, About, Skills and Contact sections
- Interactive product card demo (colour, layout, sale price, demo cart)
- Email draft form and copy-address button (no backend, nothing stored)
- Responsive layout, automatic dark mode, reduced-motion support
- Skip link, visible focus states, keyboard-friendly menu
- Readable and navigable without JavaScript

## Structure
    index.html        content and metadata
    css/style.css     design tokens and layout
    js/main.js        progressive enhancements
    assets/           favicon and social sharing image
    404.html          not-found page

No build step or packages. Fonts load from Google Fonts with system fallbacks.

## Run locally
    python3 -m http.server 8000
Then open http://localhost:8000.

## Maintain
Edit text in `index.html` and colours in the `:root` block of `css/style.css`.
Pushing to `main` redeploys through GitHub Pages (Settings, Pages, branch `main`, folder `/`).
