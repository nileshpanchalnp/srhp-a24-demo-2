# SRHP Films: A24-style redesign

React + Vite + TypeScript + Tailwind 3 + Framer Motion + Lenis.

    npm install
    npm run dev

## Pages
- `/` stacked full-screen hero (each film slides over the previous one on scroll), rails, festival spotlight, studio, news, contact band
- `/films` filterable grid · `/films/:id` film detail (still, trailer modal, credits, synopsis, press, more films, next film)
- `/newsandevent` featured story + tag filter + load more · `/about` · `/contact` (posts to `/api/contact`) · `/terms` · `/privacy`

## Edit content
- Films: `src/data/filmsData.ts` (order = order on site; Grace artwork: drop `grace-poster.*` / `grace-hero.*` into `src/img/films/`)
- News: `src/data/newsData.ts` · About copy: `src/data/aboutData.ts` · Awards / contact details: `src/data/pressData.ts`
- Light / dark theme tokens: `src/index.css` (default is light, like a24films.com)
