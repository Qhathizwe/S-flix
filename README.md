# S-FLIX
<img src="https://socialify.git.ci/Qhathizwe/S-flix/image?language=1&owner=1&name=1&stargazers=1&theme=Light" alt="S-flix" width="640" height="320" />
S-flix — Streaming Platform UI Challenge

A responsive, Netflix-style movie streaming landing page built as a front-end UI challenge. The project recreates a hero banner, movie carousels, genre selector, and footer, fully adapted for mobile, tablet, and desktop screens.

🎬 Overview

S-flix is a single-page React + TypeScript UI featuring:

A full-screen hero banner with a featured title, description, play button, and prev/next navigation
A "Latest Release" horizontal carousel
A "Top Trending" horizontal carousel
A "Select Genre" category grid with colored genre cards
A multi-column footer with contact info, site links, and social icons

Built from a static design reference and implemented mobile-first, with consistent breakpoints across every component.

🛠️ Tech Stack
React with TypeScript
Vite (build tool / dev server)
CSS Modules for scoped, component-level styling
Static image assets (posters, icons) bundled locally
📁 Project Structure
src/
├── App.tsx                      # Root component — assembles the full page
├── App.module.css               # Global reset + app-level container styles
├── components/
│   ├── Hero/
│   │   ├── Hero.tsx              # Hero banner shell (nav + background image)
│   │   ├── Hero.module.css
│   │   ├── HeroContent.tsx       # Title, description, play button, arrows
│   │   ├── HeroContent.module.css
│   │   └── Hero-assets/          # Icons + hero background image
│   ├── main/
│   │   ├── MainContent.tsx       # Latest Release + Top Trending sections
│   │   └── MainContent.module.css
│   ├── images and title props/
│   │   ├── SlideProps.tsx        # Reusable horizontal-scroll carousel component
│   │   └── SlideProps.module.css
│   └── footer/
│       ├── Footer.tsx
│       ├── Footer.module.css
│       └── footer assets/        # Contact + social icons
└── assets/
    └── movies/                  # Poster images for carousels
📱 Responsive Strategy

The layout is built mobile-first: base styles target a 320px viewport, with min-width media queries layering in complexity as the screen grows.

Breakpoint	Range	Layout behavior
Mobile	320px and up	Single column, stacked content, horizontal-scroll carousels
Large mobile	480px and up	Minor spacing/typography adjustments
Tablet	768px and up	Increased padding, 2-column footer grid
Small laptop	1024px and up	Carousels/genre grid switch to fixed 4-column grids; footer becomes a single row

Fluid sizing (clamp(), relative units) is used throughout for typography, spacing, and image sizing, so elements scale smoothly between breakpoints rather than jumping abruptly.

✨ Key Implementation Details
Reusable SlideItems component — powers both the "Latest Release" and "Top Trending" carousels from a single, typed component (SlideProps.tsx), taking a title and an array of 4 slide items as props.
Horizontal scroll on mobile → CSS grid on desktop — carousel rows use overflow-x: auto with scroll-snap on small screens, then switch to a repeat(4, 1fr) grid at the 1024px breakpoint, avoiding overflow on narrow viewports.
aspect-ratio for poster images — movie posters use aspect-ratio: 2 / 3 with object-fit: cover instead of fixed pixel heights, keeping proportions consistent across all screen sizes.
No inline styles — all styling lives in CSS Modules so responsive rules (media queries) can reliably override defaults; inline styles were removed throughout to avoid specificity conflicts.
🚀 Getting Started
bash
# Install dependencies
npm install

# Start the dev server
npm run dev

# Build for production
npm run build

The app runs locally via Vite's dev server (default: http://localhost:5173).

🧭 Known Limitations / Next Steps
"Drag to next" scroll-hint indicators are being added incrementally across carousel sections
"…more" text truncation on the hero description is not yet implemented
Prev/next arrow buttons in the hero are functional visually but not yet wired to actual carousel logic
Genre cards currently use static images/colors; category filtering is not yet implemented
📸 Design Reference

Built from a provided static UI mockup (movie streaming landing page) as the source design for layout, typography, and color choices.
