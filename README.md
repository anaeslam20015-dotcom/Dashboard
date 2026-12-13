# Dashboard

Live demo: https://dashboard-omega-two-25.vercel.app

A five-page Angular dashboard that pulls live data from four public APIs: currency exchange rates, cryptocurrency markets, weather and news. Built to practise modern Angular: standalone components, signals, lazy-loaded routes and third-party data grids.

## Pages

- **Overview** - one screen with the USD/EGP rate and a swap toggle, Bitcoin price and 24h change, Cairo weather, the top 4 coins, key exchange rates and the latest headlines, all requested in parallel with RxJS forkJoin.
- **Markets** - a currency converter plus an AG Grid table of 166 currencies with flag cell renderers, search, sorting and pagination.
- **Crypto** - top gainer, top loser and 24h volume cards, plus an AG Grid of the top 250 coins with custom renderers: coin logos, 7-day SVG sparklines and a volume to market-cap ratio column with colour thresholds.
- **Weather** - city search with quick-city shortcuts, current conditions, feels-like, humidity, wind and UV tiles, an hourly strip and a 3-day forecast.
- **News** - nine category filters, a card grid with images and source icons, client-side search and show-more pagination.

## Tech stack

- Angular 22: standalone components, signals and computed, the new control flow, lazy routes with titles
- TypeScript and RxJS (forkJoin, catchError, map)
- PrimeNG 22, AG Grid 36, Bootstrap 5
- A typed service layer per feature, with interfaces for every API response

## APIs

| Source | Used for |
|---|---|
| open.er-api.com | exchange rates |
| CoinGecko | crypto markets and sparklines |
| WeatherAPI | weather and forecast |
| NewsData.io | headlines |

## Getting started

npm install
npm start
npm run build

The app runs at http://localhost:4200.

## What I would improve next

- Per-widget error states with a retry button, so one failing API does not empty the whole page
- Caching responses with a short TTL to stay inside the free-tier rate limits
- Unit tests for the services with HttpTestingController
- Moving the API keys behind a serverless proxy
