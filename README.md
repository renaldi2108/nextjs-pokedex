# Pokédex Web

A Pokédex for the 151 Pokémon of the first generation, built with Next.js and Material 3 design. On a phone it looks
and behaves like a mobile app; on a larger screen it becomes a full website layout.

<p>
  <img src="docs/screenshots/desktop-list.png" alt="The Pokédex list on a desktop browser" width="100%">
</p>

<p>
  <img src="docs/screenshots/phone-list.png" alt="The Pokédex list on a phone" width="32%">
  <img src="docs/screenshots/phone-detail.png" alt="Pikachu's detail page on a phone" width="32%">
  <img src="docs/screenshots/phone-dark.png" alt="Charizard's detail page in dark mode" width="32%">
</p>

## Contents

- [Features](#features)
- [Getting started](#getting-started)
- [Available scripts](#available-scripts)
- [Tech stack](#tech-stack)
- [Project structure](#project-structure)
- [Architecture](#architecture)
- [Design](#design)
- [Testing](#testing)
- [Data and credits](#data-and-credits)

## Features

**Browsing and search**

- All 151 first-generation Pokémon, each on a card tinted with the colour of its primary type.
- Search by name or by Pokédex number (`char`, `25`, `007`).
- Filter by one or more of the 18 types, and sort by number, name or overall strength.
- The header takes on the blended colour of the selected types, so the page reflects the active filter at a glance.
- Filters are part of the URL (for example `/?types=fire,water&sort=strongest`), so a filtered list can be
  bookmarked, shared, and survives a page reload.

**Pokémon details**

- A page for every Pokémon with its artwork, types, description, category, height, weight, gender ratio, base stats
  and number of moves learned by level.
- The evolution chain, with how each stage is reached (level, item or trade). Each stage links to its own page.
- Previous and next links for moving through the Pokédex in order (desktop).

**Favourites**

- Any Pokémon can be marked as a favourite from its card or its detail page.
- Favourites are stored in the browser and stay in sync across open tabs. No account is required.

**Experience**

- Responsive layout: app-like screens on phones; a top navigation bar, a filter sidebar and a two-column
  detail page on screens 1024 px and wider.
- Light and dark themes that follow the operating system setting.
- Fast loads: every page is pre-rendered, so the content is visible immediately, including after a refresh.
- Accessible markup: labelled controls, keyboard support, screen-reader friendly tabs, meters for stats, and reduced
  motion when the system requests it.

## Getting started

### Prerequisites

- Node.js 20.9 or later
- npm
- Internet access when building or running the site for the first time (data is loaded from PokeAPI)

### Installation

```bash
git clone <repository-url> pokedex-web
cd pokedex-web
npm install
```

### Running locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Resize the browser window to switch between the mobile and the
desktop layout.

### Production build

```bash
npm run build
npm start
```

The build pre-renders the list, the favourites page and all 151 detail pages.

## Available scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server with hot reloading. |
| `npm run build` | Creates an optimised production build. |
| `npm start` | Serves the production build. |
| `npm run lint` | Runs ESLint, including the architecture and naming rules described below. |
| `npm test` | Runs the unit and component tests. |
| `npm run coverage` | Runs the unit and component tests with a coverage report (the build fails below 100%). |
| `npm run e2e` | Runs the end-to-end tests in a real browser against the production build. Run `npm run build` first. |
| `npm run check` | Runs everything above in sequence: type checking, linting, tests with coverage, the build and the end-to-end tests. Use it before committing. |

The first time you run the end-to-end tests, install the browser they use:

```bash
npx playwright install chromium
```

## Tech stack

| Area | Choice |
|---|---|
| Framework | [Next.js 16](https://nextjs.org) with the App Router, Cache Components and Partial Prefetching |
| UI | React 19 (Server and Client Components) |
| Language | TypeScript |
| Styling | Tailwind CSS 4 with Material 3 design tokens as CSS variables |
| Data | [PokeAPI](https://pokeapi.co) GraphQL endpoint, validated with [Zod](https://zod.dev) |
| Fonts | Roboto, self-hosted through `next/font` |
| Unit and component tests | [Vitest](https://vitest.dev), React Testing Library, jsdom |
| End-to-end tests | [Playwright](https://playwright.dev) |

## Project structure

```
src/
├── app/                    Routes: pages, layout, error and not-found screens, global styles
│   ├── page.tsx            /                 the Pokédex list
│   ├── pokedex/[id]/       /pokedex/25       a Pokémon's page
│   └── favorites/          /favorites        the favourites list
├── features/               One folder per feature (pokedex, detail, favorites), each laid out the same way:
│   └── pokedex/
│       ├── constants.ts    The feature's constant values (sort orders, the empty filter, …)
│       ├── lib/            Business logic and the screen's UI state (pure TypeScript, no React)
│       ├── controllers/    The screen's controller: its state and events (pokedex-controller.ts)
│       ├── hooks/          Reusable view behaviour, one hook per file (use-url-filter.ts)
│       └── ui/
│           ├── pokedex-screen.tsx        The screen: lays components out and connects them to the controller
│           └── components/               Presentational components, one file per part of the screen
├── shared/                 Code used by more than one feature
│   ├── constants/          Constant values: Pokédex facts, storage keys, layout, type colours, icons, asset URLs
│   ├── controllers/        The navigation bar's controller
│   ├── hooks/              Reusable hooks: dialogs, browser-only rendering, and the React bindings of the stores
│   ├── store/              Data kept in the browser, plain TypeScript: favourites (observable), the back-navigation trail
│   ├── lib/                Data model, formatting, type colours, card state, favourites storage format
│   ├── navigation/         Every address of the site, the navigation bar's state, the back-navigation trail
│   └── ui/                 The navigation bar and shared components (cards, chips, artwork)
└── server/                 Data access layer: the only code that talks to PokeAPI (its constants in pokeapi/constants.ts)

eslint-rules/               Project lint rule for file and folder names
test/                       Unit and component tests, mirroring the folders of src/
├── features/               e.g. test/features/pokedex/lib/filter.test.ts tests src/features/pokedex/lib/filter.ts
├── shared/
├── server/
└── support/                Test setup, mocks and fixtures shared by the tests
e2e/                        End-to-end tests
docs/screenshots/           Images used in this README
```

## Architecture

### Layers

The code is organised by feature, with a separate data access layer. Each layer has a clear responsibility and may
only depend on the layers below it:

```
 app (routes)
   │
   ├──────────────►  features (pokedex, detail, favorites)
   │                     │
   │                     ▼
   │                  shared (model, constants, stores, hooks, common UI)
   │                     ▲
   └──────────────►  server (data access layer)
```

| Layer | Responsibility | May import |
|---|---|---|
| `app` | Routing only. Reads route parameters, asks the server layer for data and renders a feature. | everything |
| `features/*` | Everything that belongs to one feature: its screen and components (`ui/`), its controller (`controllers/`), its hooks (`hooks/`), its logic and UI state (`lib/`) and its constants (`constants.ts`). | `shared` |
| `shared` | What several features use: the data model and logic, constants, browser stores, hooks, the navigation bar's controller and common components. | nothing above it |
| `server` | Fetching, validating, caching and shaping data. Runs only on the server. | `shared/lib`, `shared/constants` |

These rules are enforced by ESLint, so a change that breaks them fails `npm run lint`. In particular, one feature
cannot import another feature, and client code cannot import the server layer. Moving shared code to `shared` keeps
features independent and easy to change or remove.

### Screens, controllers and components

Every page is built from the same four parts, each with one job:

```
 route (src/app)      reads the URL, loads the data, renders one screen
   │
 screen               lays components out; takes state and events from its controller
   │
 controller           holds the screen's state (filter, open sheet, favourites) and handles its events
   │
 UI state (lib/)      turns data into exactly what the components show: texts, numbers, colours, links
   │
 components           render props and report clicks; nothing else
```

| Part | Where | Example |
|---|---|---|
| Screen | `features/<name>/ui/<name>-screen.tsx` | `PokedexScreen`, `DetailScreen`, `FavoriteScreen` |
| Controller | `features/<name>/controllers/<name>-controller.ts` | `usePokedexController`, `useDetailController`, `useFavoriteController` |
| UI state and business logic | `features/<name>/lib/` | `pokedexUiState`, `detailUiState`, `filterPokedex`, `typeCounts` |
| Components | `features/<name>/ui/components/` | `PokedexHeader`, `FilterSheet`, `FilterPanel`, `PhoneDetail` |

Components hold no business logic. They receive a ready-to-render UI state (for example `"2 dari 151 Pokémon"`, a
list of type options with their counts, or a card with its number, link and favourite label) and call back on user
actions. Every rule lives in plain TypeScript functions under `lib/`, with no React, so each one is unit-tested on its
own and shared by the phone and the desktop layout.

Controllers and hooks are kept apart, because they play different roles:

| Folder | Role | Examples |
|---|---|---|
| `controllers/` | A screen's state and events; exactly one per screen | `usePokedexController`, `useDetailController` |
| `hooks/` | Reusable view behaviour, and the React bindings of the stores | `useModalDialog`, `useDetailTabs`, `useUrlFilter`, `useFavorites` |
| `store/` | Data kept in the browser, without React | `favoritesStore` (observable), `trailStore` |

Controllers are written as React hooks, since that is how React keeps state, but they are not general-purpose: a
controller belongs to its screen, while a hook can be used anywhere. The dependencies run one way: a screen calls its
controller; a controller uses hooks, stores and business logic; hooks use stores; stores use nothing from React.
Business logic, UI state, constants and the data access layer use no hooks at all.

The detail page is rendered on the server. Its interactive buttons (back and favourite) are small client components
connected to the screen's controller in `detail-actions.tsx`, and passed to the layouts as slots.

### Constants

Constant values are never scattered through the code. They live in constants files: `src/shared/constants/` for
values used across the site, a feature's `constants.ts` for its own, and `src/server/pokeapi/constants.ts` for the
data access layer. Route files keep the values Next.js reads from them (`metadata`, segment config).

### Lint rules

The architecture is checked by ESLint, so `npm run lint` fails when a change breaks it:

| Rule | Applies to |
|---|---|
| A feature never imports another feature; `shared` imports nothing above it; `server` knows no UI | every layer |
| No React, Next.js, hooks, controllers or UI in logic, UI state, constants and stores | `lib/`, `constants`, `shared/navigation/`, `shared/store/` |
| React and Next.js hooks are used in `controllers/` and `hooks/` only | all of `src/` outside them |
| No stores, favourites or server access in a screen: they come through its controller | `ui/` |
| A controller holds state and events, no components | `controllers/` |
| A hook depends on neither components nor controllers | `hooks/` |
| No business logic, controllers, router, server or browser storage in a component | `ui/components/` |
| `UPPER_CASE` constants only in constants files | all of `src/` except routes |
| No relative imports that climb more than one folder; use `@/…` | all of `src/` |

### Naming

Names are checked by ESLint as well: identifiers by `@typescript-eslint/naming-convention`, files and folders by a
small project rule in `eslint-rules/file-naming.mjs`.

**In code**

| What | Format | Example |
|---|---|---|
| Types, interfaces, classes | `PascalCase`; interfaces without an `I` prefix | `PokemonPage`, `DetailUiState` |
| Functions, variables, parameters | `camelCase` | `filterPokedex`, `cardState` |
| Constants (in constants files only) | `UPPER_CASE` | `POKEDEX_SIZE`, `FAVORITES_KEY` |
| React components (`.tsx` only) | `PascalCase` | `PokemonCard`, `PokedexScreen` |
| Hooks (in `hooks/` only) | `use` + `PascalCase` | `useModalDialog` |
| Controllers (in `controllers/` only) | `use…Controller` | `usePokedexController` |
| Stores (in `store/` only) | `…Store` | `favoritesStore` |

The `use` prefix is reserved for hooks and controllers, so a function elsewhere cannot be mistaken for one.

**Files and folders**

Every folder and file is `kebab-case`, apart from Next.js route segments such as `[id]`. A file's folder says what it
holds, and its name says what it exports:

| File | Must export |
|---|---|
| `controllers/<name>-controller.ts` | `use<Name>Controller` |
| `hooks/use-<name>.ts` | `use<Name>` |
| `store/<name>-store.ts` | `<name>Store` |
| `ui/<name>-screen.tsx` | `<Name>Screen` |
| `lib/<name>-ui-state.ts` | `<name>UiState` |

Views (`ui/`) are `.tsx`; logic, constants, controllers, hooks, stores and the data access layer are `.ts`. Every
unit test is `test/<path of the file it tests>.test.ts(x)`, so a test without a matching file in `src/` fails the
lint, and end-to-end tests are `e2e/<name>.spec.ts`.

### Data access layer

`src/server/` is the single point of contact with PokeAPI:

- **Server only.** The module is marked with `server-only`; importing it from browser code is a build error.
- **One request, cached.** All 151 Pokémon are loaded with a single GraphQL query. The result is cached for a day
  with Next.js `"use cache"`, so pages are served from the cache rather than from PokeAPI.
- **Validated.** Responses are checked against a Zod schema. If PokeAPI ever changes its format, the error names the
  field that changed instead of surfacing as missing values on a page.
- **Shaped for the page.** Pages receive only what they display (data transfer objects): the list gets a short
  summary per Pokémon; a detail page gets that Pokémon, its resolved evolution chain and its neighbours.

### Rendering

| Route | Strategy |
|---|---|
| `/` | Static. The HTML contains all 151 cards, so the list appears immediately, also after a refresh. A filter in the URL is applied in the browser; a small inline script keeps the grid hidden until then, so a filtered link never shows the unfiltered list first. |
| `/pokedex/[id]` | Static. All 151 pages are generated at build time. Any other number returns a proper 404, and padded numbers redirect to one canonical address (`/pokedex/025` → `/pokedex/25`). |
| `/favorites` | Static frame (navigation, title). The favourites themselves are read from the browser's storage. |

### Routing

Next.js maps folders to pages (`src/app/page.tsx` is `/`, `src/app/pokedex/[id]/page.tsx` is `/pokedex/25`), so the
pages stay where the framework expects them. The addresses themselves are defined once, in
`src/shared/navigation/routes.ts`:

```ts
routes.pokedex()        // "/"
routes.pokedex("pika")  // "/?q=pika"
routes.detail(25)       // "/pokedex/25"
routes.favorites()      // "/favorites"
detailId("025")         // 25; null for anything that is not one of the 151
```

Links, redirects and programmatic navigation always use these functions rather than writing paths by hand, so
renaming an address is a change to one file.

### State

| State | Where it lives | Why |
|---|---|---|
| Search, types, sort | URL query string | Shareable, bookmarkable, survives reloads |
| Favourites | `localStorage`, through `favoritesStore` | Personal, needs no account; observable, so every component and tab stays in sync |
| Navigation history for the back button | `sessionStorage`, through `trailStore` | The back button returns to the previous page of the site, or to the list when a page was opened directly |
| Filter sheet draft | The Pokédex screen's controller | Kept until "Terapkan", dropped when the sheet is closed |
| Open tab of the detail sheet | `useDetailTabs` | Short-lived view state |

## Design

The interface follows Material 3 design:

- **Colour by type.** Each of the 18 types has a seed colour. Card backgrounds, text, accents and the detail page's
  gradient are derived from it, in separate light and dark variants. Colours are mixed in the Oklab colour space, so
  blends stay even and readable.
- **Light and dark.** Both colour schemes are delivered in CSS through `light-dark()` and follow the system setting
  without JavaScript.
- **Typography.** Roboto, with heavy display weights for titles and Material's text scale elsewhere.
- **Shapes and motion.** Rounded 24 px cards, pill-shaped search and chips, a 32 px sheet; the detail artwork floats,
  the background Poké Ball turns slowly, and stat bars grow on first view. Animations are disabled when the system
  asks for reduced motion.
- **Two layouts, one codebase.** Phones get app-like screens; wide screens get a website layout with a navigation
  bar, a filter sidebar that applies changes immediately, and a detail page without tabs. Both layouts share the same
  components and data.

<p>
  <img src="docs/screenshots/desktop-detail.png" alt="Pikachu's detail page on a desktop browser" width="49%">
  <img src="docs/screenshots/desktop-filtered-dark.png" alt="The list filtered by Fire and Water in dark mode" width="49%">
</p>

## Testing

The project has two complementary test suites.

### Unit and component tests

```bash
npm run coverage
```

Vitest with React Testing Library covers everything below the routes (`shared`, `features` and `server`), with a
required coverage of 100% for lines, branches, functions and statements. The tests are kept apart from the
application code in `test/`, which mirrors the folders of `src/`, so the test for any file is easy to find. The
suite covers:

- **Logic and UI state:** formatting, type colours, search, filtering, sorting, type counts, reading and writing
  filters in the URL, routes, evolution chains and descriptions, and the UI state of every screen and card.
- **Data access layer:** response validation, HTTP and GraphQL errors, caching, the data returned to pages, and
  neighbours at either end of the Pokédex. Network calls are replaced with test doubles.
- **Stores and hooks:** the favourites store (subscribers, other tabs, server rendering) and the back-navigation
  trail.
- **Screens and components:** cards, the navigation bar, the list and its filters on both layouts (with the filter
  sheet's draft), the detail page on both layouts, and the favourites page. Controllers are tested through the
  screens they drive.

Test names describe behaviour in plain sentences, for example *"keeps the light container lighter than the dark one,
and onSeed readable"*.

### End-to-end tests

```bash
npm run build
npm run e2e
```

Playwright runs the production build in Chromium twice: once as a phone (Pixel 7) and once as a desktop browser,
each exercising its own layout. The tests cover the list appearing directly in the HTML, filtered links, search,
type and sort filters, the URL, the detail page and its evolution links, back navigation, 404 pages and redirects,
searching from the navigation bar, and favourites across pages and reloads.

To review the interface, the end-to-end tests can save light and dark screenshots of every step:

```bash
SHOTS=./screenshots npm run e2e
```

## Data and credits

- Pokémon data is provided by [PokeAPI](https://pokeapi.co).
- Official artwork is served from the [PokeAPI sprites](https://github.com/PokeAPI/sprites) repository.
- Pokémon and all related names are trademarks of Nintendo, Creatures Inc. and GAME FREAK Inc. This is a personal,
  non-commercial project and is not affiliated with or endorsed by them.
