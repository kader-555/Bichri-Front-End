# Bichri (بيشري) - Frontend

Bichri is an Arabic (RTL) marketplace where people publish products for sale and browse,
search and filter the products of others. Buyers can see each seller's public page and
ratings. This repository is the web frontend; the data comes from a separate Django REST
API (the Bichri backend).

Built with Angular 21 (standalone components, signals, the new control flow), Bootstrap 5
and Bootstrap Icons.

## Requirements

- Node.js (a version supported by Angular 21) and npm
- The Bichri backend running on **port 8000** (see below)

## Getting started

```bash
npm install
npm start
```

Then open http://localhost:4200/. The page reloads when you change a source file.

The backend must be running at the same time, on port 8000 of the same machine
(for example with `python manage.py runserver 0.0.0.0:8000` in the backend project).
Without it, product lists, login and publishing will show errors.

### Opening the app from a phone on the same network

Open `http://<PC_LAN_IP>:4200` on the phone. The host must be listed in both
`allowedHosts` lists in `angular.json`, and the backend must allow it too
(`PC_LAN_IP` in the backend settings). See the comment at the top of
`src/environments/environment.ts`.

## Where the API URL comes from

`src/environments/environment.ts` picks the API from the address the page was opened with:

| Page opened at | API used |
| --- | --- |
| `localhost`, an IP address, `*.local`, `*.localhost`, or a single-word host name | the same host on port 8000, e.g. `http://192.168.1.16:8000` |
| any other (public) host name | `https://bichriproject.pythonanywhere.com` |
| no browser window (server-side rendering) | `http://localhost:8000` in development builds, the production API in production builds |

There is no IP to edit in the frontend code.

## Scripts

| Command | What it does |
| --- | --- |
| `npm start` | Development server on port 4200 (`ng serve`) |
| `npm run build` | Production build into `dist/bichri/` |
| `npm run watch` | Development build that rebuilds on every change |
| `npm test` | Unit tests (Vitest, through `ng test`) |
| `npm run serve:ssr:bichri` | Runs the server build from `dist/` (after `npm run build`) |

## Tests

```bash
npm test                     # watch mode
npx ng test --watch=false    # run once (for CI or a quick check)
```

Spec files sit next to the code they test (`*.spec.ts`). They cover the app shell and
logic that is easy to break: the product card cover image, the category tree, reading
the product filters from the URL, and API date parsing.

## Project structure (short)

```
src/app/
  pages/            routed pages (products, publish, my-products, my-purchases, profile, seller, help)
  pages/help/       help center: about, how it works, FAQ, safety tips, contact, terms, privacy
  product-details/  product page and its parts
  services/         API access (products, auth, ...)
  models/           API types and small mapping helpers
  shared/           reusable pieces (empty state, confirm dialog, date and error helpers)
src/environments/   API URL selection
public/             images, icons and fonts
```
