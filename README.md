# HOUSE — Apartment Booking Landing Page

A single landing page for **HOUSE**, an apartment/booking website, built with React, Bootstrap, and custom CSS. Implemented from the [HOUSE Figma design](https://www.figma.com/design/sOIkgcm3rfRzMAM6xAoqJ3/HOUSE-%7C-Booking-app-website--Community-).

## Tech Stack

- **React 19** + **Vite** — component structure and fast dev/build tooling
- **Bootstrap 5** — base grid/reset, imported globally alongside custom CSS
- **Custom CSS** — design tokens (colors, typography, spacing) and all visual styling, co-located per component
- **react-icons** — lightweight SVG icon set (social, UI, and feature icons)

## Project Structure

```
src/
  components/
    Header/        Top contact bar + main navigation
    Hero/           Hero banner with headline, CTAs and background image
    Stats/          Highlighted stats bar (386+, 56+, 78K+, 15th+)
    About/          "Apartemen impian dan ruangan yang modern" section
    Services/       Service highlight + "Layanan Yang Mendukung" cards
    WhyUs/          Dark "Kami Memberikan Hasil Layanan Terbaik" section
    Gallery/        Apartment photo gallery grid
    Testimonials/   Customer testimonial cards over a video banner
    CTA/            "Tempati Apartemen Terbaik" call-to-action banner
    Blog/            Blog post preview cards
    Footer/         Footer with links and contact info
  data/
    images.js       Centralized image/avatar URLs used across sections
  index.css         Global design tokens, resets, and shared utility classes
  App.jsx           Assembles all sections into the page
  main.jsx          App entry point (mounts App, imports Bootstrap + global CSS)
```

Each component owns its own `.jsx` and `.css` file, keeping styles scoped and easy to navigate.

## Getting Started

```bash
npm install
npm run dev
```

The dev server starts at `http://localhost:5173/`.

### Other scripts

```bash
npm run build     # production build to dist/
npm run preview   # preview the production build locally
npm run lint       # run oxlint
```

## Notes

- Photography is sourced from Unsplash (`images.unsplash.com`) and avatars from `pravatar.cc`, referenced by URL in `src/data/images.js`. Swap these for real/licensed assets before shipping to production.
- Colors, fonts (Playfair Display for headings, Jost for body text) and spacing live as CSS custom properties in `src/index.css`, so the theme can be adjusted from a single place.
