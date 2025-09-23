# Space News

A modern Angular Single-Page Application (SPA) with search, pagination, article details, and a clean dark design. Built with Angular Material, SCSS, and RxJS. State is managed in a lightweight way using BehaviorSubjects.

## Demo (local)
- Dev server (default): `http://localhost:4200` (the port may change if 4200 is busy)

## Features
- Keyword search with highlighted matches (title/summary; title has higher priority)
- Article cards (summary trimmed, click to open details)
- Pagination via "Show More Articles" (fetches +20 each time)
- Article details page (title, date, source, link to original)
- Clean dark theme with smooth header-to-content transition
- Material UI components (cards, inputs, buttons, spinner)
- SCSS preprocessor for styles

## Tech Stack
- Angular 20 (standalone components)
- Angular Material (MatCard, MatInput, MatButton, MatProgressSpinner)
- SCSS (nesting, responsive design, effects)
- RxJS (map, switchMap, catchError, BehaviorSubject)
- Angular Router (lazy-loaded components)

## API
Spaceflight News API v4: `https://api.spaceflightnewsapi.net/v4/articles`
- List: `GET /v4/articles?limit=20&offset=0`
- Params: `limit`, `offset`, `search`, `news_site`
- Response: `{ count, next, previous, results: Article[] }`

## State Management (example)
State is managed in `NewsService` via BehaviorSubjects:
- `articlesSubject: BehaviorSubject<Article[]>` — all loaded articles
- `filteredArticlesSubject: BehaviorSubject<FilteredArticle[]>` — filtered list
- `loadingSubject: BehaviorSubject<boolean>` — loading flag
- `searchQuerySubject: BehaviorSubject<string>` — current query

Key RxJS operators:
- `map` — extract/transform API responses
- `switchMap` — get article by route param on the details page
- `catchError` — error handling with safe fallbacks

## Material UI
Used modules:
- `MatCardModule` — article cards
- `MatInputModule` — search input
- `MatButtonModule` — buttons (e.g., Show More Articles)
- `MatProgressSpinnerModule` — loading spinner

## Styles (SCSS)
- Component styles are written in `.scss`
- Dark theme with glassmorphism (blurred translucent cards)
- Responsive grid for cards
- Smooth decorative wave transition beneath the header

## Architecture
```
src/app/
  components/
    home/        # Home: list, search, pagination
    article/     # Article details page
  services/
    news.service.ts    # API + state (BehaviorSubject)
  models/
    article.model.ts   # API types
  app.routes.ts        # Routes (standalone, lazy load)
  app.config.ts        # Providers (router, http, animations)
```

## Getting Started
1) Install dependencies
```bash
npm ci
```
2) Run the dev server
```bash
ng serve
```
3) Open in your browser
```
http://localhost:4200
```

## NPM Scripts
- `npm start` → `ng serve`
- `npm run build` → `ng build`
- `npm test` → `ng test`

## Development Notes
- By default, 20 items are fetched per page. "Show More Articles" increases `offset` and appends items to the list
- Search resets `offset` and applies filtering to already loaded articles, prioritizing matches in the title
- Highlighting is done by inserting `<mark>` on matched tokens

## The Requirements Checklist
- CSS preprocessors: SCSS — ✓
- Material UI: Angular Material — ✓
- State management example: BehaviorSubject in `NewsService` — ✓
- RxJS example: `map`/`switchMap`/`catchError` + reactive route data — ✓

---

# Changelog
- Dark theme, header wave, unused code cleanup
- Pagination with “Show More Articles”
- Search with highlighting and title priority
- Standalone lazy-loaded components
