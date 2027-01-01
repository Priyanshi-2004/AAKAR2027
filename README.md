# AAKAR 2027 — Festival Website

A dark, cinematic, fully responsive front-end for **AAKAR 2027**, the annual college
technical and cultural festival. Built as a premium demo experience: neon portal hero,
animated statistics, category arenas, event discovery with detail modals, a two-day
schedule, lightbox gallery, team showcase, sponsor marquees and a validated demo
registration flow.

## Stack

- React 18 + Vite
- Framer Motion (scroll reveals, modals, parallax, staggered hero letters)
- Lucide React (icons)
- Custom CSS (no UI framework) — `src/styles/global.css` + `src/styles/animations.css`

## Getting started

```bash
npm install
npm run dev      # local development
npm run build    # production build to /dist
npm run preview  # serve the production build
```

## Project structure

```
src/
  components/        # all UI sections and shared pieces
    Navbar.jsx         Hero.jsx          Preloader.jsx
    About.jsx          Categories.jsx    Events.jsx
    EventModal.jsx     Schedule.jsx      Gallery.jsx
    Team.jsx           Sponsors.jsx      FinalCTA.jsx
    Footer.jsx         RegistrationModal.jsx
    CustomCursor.jsx   SectionHeading.jsx
  context/
    RegisterContext.jsx  # opens the registration modal from anywhere
  data/               # demo content, fully editable
    events.js  schedule.js  team.js  sponsors.js  gallery.js
  pages/
    Home.jsx
  styles/
    global.css  animations.css
  App.jsx
  main.jsx
```

## Notes

- All content is demo data — swap the files in `src/data/` for the real lineup,
  schedule, crew and partners.
- Photography uses royalty-free placeholders (picsum.photos) until official festival
  images are available.
- Registration is a front-end demonstration only: nothing is submitted, saved or
  sent to a server.
- Animation respects `prefers-reduced-motion`; the custom cursor only appears on
  fine-pointer (desktop) devices.
