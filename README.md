# IndusERP — Industrial & Manufacturing ERP Dashboard Template

A responsive HTML dashboard template for industrial plants and manufacturing operations: OEE (Overall Equipment Effectiveness) monitoring, an interactive machine floorplan, and a work-order kanban board for production orders (SPK). Now with **8 pages** and a **light / dark mode** toggle on every page.

## What's inside

```
IndusERP/
├── HTML/                  Static HTML version — open and use, no build step
│   ├── index.html               OEE & Manufacturing Overview dashboard
│   ├── machine-floorplan.html   Interactive plant floorplan map
│   ├── production-orders.html   Work Orders (SPK) kanban board
│   ├── machine-list.html        Machine table (search / filter / pagination)
│   ├── reports.html             Weekly OEE reports & downtime analytics
│   ├── settings.html            Plant profile, thresholds, shifts, theme
│   ├── login.html               Sign-in page (demo)
│   ├── 404.html                 Not-found page
│   └── assets/                  CSS + JS + local vendor libraries & fonts
├── NodeJS_Starter/        Express + EJS starter (mock plant data)
│   ├── server.js                Computes OEE score + status counts
│   ├── package.json
│   ├── data/plant.js            OEE factors, chart series, machines, orders
│   ├── views/                   EJS templates for all 8 pages (+ partials)
│   └── public/                  Static CSS + JS served by Express
├── Source_SCSS_Vite/      SCSS source + Vite build setup (all 8 pages)
│   ├── src/scss/                _variables.scss, _pages.scss, app.scss
│   ├── src/js/main.js
│   ├── package.json
│   └── vite.config.js
└── Documentation/         Feature overview and user guide
```

## Pages

- **OEE & Manufacturing Overview** (`index.html`) — total plant OEE score with a radial gauge, Availability / Performance / Quality breakdown, hourly production output trend, and plant machine status.
- **Machine Floorplan** (`machine-floorplan.html`) — interactive plant floorplan; click any machine node to inspect live sensor readings (temperature, motor speed, operator, OEE).
- **Production Orders** (`production-orders.html`) — work-order kanban board tracking batches from raw material preparation through Quality Control approval.
- **Machine List** (`machine-list.html`) — searchable, filterable, paginated table of all plant machines with status, temperature, motor speed, OEE, and operator.
- **Reports** (`reports.html`) — weekly OEE report and downtime analytics charts.
- **Settings** (`settings.html`) — plant profile, OEE thresholds, shift configuration, and theme preference.
- **Login** (`login.html`) — demo sign-in page.
- **404** (`404.html`) — not-found page.

## Dark mode

Every page has a light / dark toggle in the top bar. The choice is saved in `localStorage` (`induserp-theme`) and applied before the page paints, so there is no flash of the wrong theme. With no saved choice, the template follows the operating system's `prefers-color-scheme`. The Settings page offers Light / Dark / System, and ApexCharts colors switch with the theme.

## Quick start

**Static HTML** — open any file in `HTML/` in a browser, or serve the folder statically. All libraries (Bootstrap 5.3, Bootstrap Icons, ApexCharts) and the Plus Jakarta Sans fonts are bundled locally under `assets/vendor/` — no CDN, so the template also works fully offline.

**Node.js starter:**
```sh
cd NodeJS_Starter
npm install
npm start
```
Then open http://localhost:3000. The starter serves all 8 pages with mock plant data from `data/plant.js`. Edit that file to connect your own data source.

**SCSS + Vite:**
```sh
cd Source_SCSS_Vite
npm install
npm run dev      # preview with hot reload
npm run build    # compile all 8 pages to dist/
```
Edit `src/scss/_variables.scss` to rebrand colors in one place.

## Built with

- Bootstrap 5.3 + Bootstrap Icons
- ApexCharts
- Plus Jakarta Sans (bundled locally)
- Node.js (Express + EJS) starter, SCSS source with Vite

## Live demo

https://mazdadangketir.github.io/indus-erp/

## License

Havenara Commercial License — see `LICENSE.md`. Regular License: one end product. Extended License: multiple end products. Redistribution of the template source is not permitted under either license. Copies purchased before 18 December 2026 keep their MIT rights.
