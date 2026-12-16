# IndusERP — Industrial & Manufacturing ERP Dashboard Template

A responsive HTML dashboard template for industrial plants and manufacturing operations: OEE (Overall Equipment Effectiveness) monitoring, an interactive machine floorplan, and a work-order kanban board for production orders (SPK).

## What's inside

```
IndusERP/
├── HTML/                  Static HTML version — open and use, no build step
│   ├── index.html         OEE & Manufacturing Overview dashboard
│   ├── machine-floorplan.html  Interactive plant floorplan map
│   ├── production-orders.html  Work Orders (SPK) kanban board
│   └── assets/            CSS + JS
├── NodeJS_Starter/        Express + EJS starter (mock machine data)
│   ├── app.js
│   ├── package.json
│   ├── routes/dashboard.js
│   ├── views/             EJS templates
│   └── public/            Static CSS + JS served by Express
├── Source_SCSS_Vite/      SCSS source + Vite build setup
│   ├── src/               HTML pages, JS, and SCSS source
│   ├── package.json
│   └── vite.config.js
└── Documentation/         Feature overview and user guide
```

## Pages

- **OEE & Manufacturing Overview** (`index.html`) — total plant OEE score with a radial gauge, Availability / Performance / Quality breakdown, hourly production output trend, and plant machine status.
- **Machine Floorplan** (`machine-floorplan.html`) — interactive plant floorplan; click any machine node to inspect live sensor readings (temperature, motor speed, operator, OEE).
- **Production Orders** (`production-orders.html`) — work-order kanban board tracking batches from raw material preparation through Quality Control approval.

## Quick start

**Static HTML** — open any file in `HTML/` in a browser, or serve the folder statically. All libraries (Bootstrap 5.3, ApexCharts) load from CDN.

**Node.js starter:**
```sh
cd NodeJS_Starter
npm install
npm start
```
Then open http://localhost:3000. The starter serves one dynamic page (OEE & Manufacturing Overview) with mock machine data from `routes/dashboard.js`. Edit that file to connect your own data source.

**SCSS + Vite:**
```sh
cd Source_SCSS_Vite
npm install
npm run dev      # preview with hot reload
npm run build    # compile to dist/
```
Edit `src/scss/_variables.scss` to rebrand colors in one place.

## Built with

- Bootstrap 5.3 + Bootstrap Icons
- ApexCharts
- Plus Jakarta Sans
- Node.js (Express + EJS) starter, SCSS source with Vite

## Live demo

https://aquascapedepok.github.io/indus-erp/

## License

Single-license use. See `LICENSE`.
