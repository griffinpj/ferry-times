<div align="center">

# Ferry Times

**Plan your ferry like a flight.**

A Google-Flights-inspired interface for Washington State Ferries, with a live three.js water scene, real WSDOT schedule data, and a containerized one-binary deploy.

[![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind](https://img.shields.io/badge/Tailwind-3-38bdf8?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![three.js](https://img.shields.io/badge/three.js-0.169-000?logo=three.js&logoColor=white)](https://threejs.org/)
[![Docker](https://img.shields.io/badge/Docker-multi--arch-2496ED?logo=docker&logoColor=white)](https://hub.docker.com/)

</div>

---

## Why

Booking a ferry on the official WSDOT page is a stack of PDF links and time tables. Booking a flight on Google Flights is one search bar and a smooth list. This project asks the obvious question: what if every public-transit lookup felt like that?

## Highlights

| | |
|---|---|
| **Single search bar** | One pod for From · To · Date · Search. Auto-search on swap. |
| **Date-aware availability** | Greys out terminals with no service for the chosen day, sourced live from WSDOT. |
| **Live WSF data** | Server-side fetch via the official WSDOT REST API. Falls back to a built-in pattern when no key is set. |
| **3D water scene** | Custom GLSL shader: sum-of-sines waves, fresnel rim, specular glint, foam at peaks. A low-poly ferry glides across the hero on every visit. |
| **Themed motion** | Wave-style entrance animation on results, ferry-themed loader, ferry-themed "Load more" pagination. |
| **Hard-pinned security** | WSDOT key is `import 'server-only'` guarded; verified absent from the client bundle. |
| **One-binary container** | Next standalone output, multi-arch (`amd64` + `arm64`) push script. |

## Tech stack

- **Framework:** Next.js 14 App Router · React 18 · TypeScript 5
- **Styling:** Tailwind CSS · custom shader water · CSS keyframe motion
- **3D:** vanilla three.js with custom GLSL
- **Data:** WSDOT WSF Schedule REST API (live) · static weekday patterns (fallback)
- **Deploy:** Docker (Node Alpine, Next standalone) · `docker compose` · `buildx` multi-arch

## Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│  Browser                                                        │
│    Hero (three.js water + ferry) · SearchBar · ResultsList      │
└─────────────────────────────────────────────────────────────────┘
              │ fetch /api/sailings · /api/destinations
              ▼
┌─────────────────────────────────────────────────────────────────┐
│  Next.js server (App Router)                                    │
│    Route handlers · lib/wsdotApi (server-only)                  │
└─────────────────────────────────────────────────────────────────┘
              │ fetch w/ Next data cache (revalidate 600s)
              ▼
┌─────────────────────────────────────────────────────────────────┐
│  WSDOT WSF Schedule REST API                                    │
│    /terminalsandmates/{date}  · /schedule/{date}/{from}/{to}    │
└─────────────────────────────────────────────────────────────────┘
```

Caching is at the `fetch` layer, shared across users. Two clients asking for Seattle → Bainbridge on the same date inside a 10-minute window share one upstream call.

## Quickstart

```bash
npm install
npm run dev
# open http://localhost:3000
```

Set a WSDOT key to enable live schedule data (free at <https://wsdot.wa.gov/traffic/api>):

```bash
echo 'WSDOT_API_KEY=your-key' > .env.local
npm run dev
```

Without a key the app still works — it serves the built-in approximate weekday patterns and shows a small banner indicating fallback mode.

## Project layout

Every file is intentionally small and single-purpose.

```
app/
  api/sailings/route.ts       live + fallback sailings handler
  api/destinations/route.ts   date-aware reachable destinations
  icon.svg                    favicon (App Router convention)
  layout.tsx · page.tsx · globals.css

components/
  Hero.tsx                    sky + scene + glass headline
  SearchBar.tsx               From · To · Date · Search · swap
  TerminalCombo.tsx           accessible combobox w/ outside-click close
  SailingCard.tsx             one sailing, time → track → arrival
  ResultsList.tsx             list + staggered wave-in animation
  LoadMoreButton.tsx          ferry-themed pagination
  SailingsLoader.tsx          ferry + waves SVG loader
  scene/SeaScene.tsx          three.js orchestrator (camera, RAF, dispose)
  scene/water.ts              GLSL shader water material
  scene/ferry.ts              low-poly ferry mesh

lib/
  types.ts                    Terminal, Route, Sailing, SearchQuery
  terminals.ts                20 WSF terminals + lookup
  routes.ts                   weekday pattern fallback
  schedule.ts                 pattern → discrete sailings for a date
  search.ts                   query → sailings · split by past/upcoming
  format.ts                   tz-aware time + duration formatters
  wsdotApi.ts                 server-only WSDOT REST client
  wsdotIds.ts                 our TerminalId → WSDOT TerminalID map
  client.ts                   typed fetcher for /api/sailings
```

## Docker

Build + run locally:

```bash
docker compose up --build
# → http://localhost:3000
```

With a key:

```bash
WSDOT_API_KEY=your-key docker compose up --build
```

The image is small (Node Alpine + Next standalone), runs as a non-root user, and ships a healthcheck.

### Push to Docker Hub (multi-arch)

```bash
docker login
DOCKERHUB_USER=yourname ./scripts/push.sh            # :latest + :<git-sha>
DOCKERHUB_USER=yourname TAG=v0.1.0 ./scripts/push.sh # also :v0.1.0
```

Buildx is initialized automatically. Default platforms: `linux/amd64,linux/arm64`. Override with `PLATFORMS=linux/amd64`.

## Configuration

| Env var | Purpose | Required |
|---|---|---|
| `WSDOT_API_KEY` | WSDOT Traveler Information API key. Server-only. | Optional — enables live data |
| `PORT` | Container port (default 3000). | Optional |

The key is loaded server-side only. `lib/wsdotApi.ts` is hardened with `import 'server-only'` so an accidental client import fails at build. CI/CD should inject the key as a runtime secret, never bake into the image.

## Design notes

- **Visual hierarchy:** the hero water lives at z-base, a sun-glow blur sits behind, a sky gradient under everything. The headline floats above via subtle text-shadow rather than a hard backplate, so the scene reads through it.
- **Smooth dissolve:** the bottom of the hero uses a four-stop linear gradient (`0% → 35% → 75% → 100%`) so deep blue fades to white over ~320px without a visible seam.
- **Stable layout:** the page reserves the scrollbar gutter and forces `w-full` on the main column so search controls never reflow when results load.
- **Motion that respects you:** every animation declares `@media (prefers-reduced-motion: reduce) { animation: none }` and the three.js loop halts under the same query.

## Roadmap

- [ ] Persist last search in `localStorage`
- [ ] Multi-leg journeys (Anacortes → San Juans interisland)
- [ ] Vessel position overlay using WSDOT Vessels REST
- [ ] Push install for departure-time notifications

## License

MIT. Schedule data © Washington State Department of Transportation, used under their public-information policy. Always confirm departures with the official WSF schedule.

## Acknowledgments

- Washington State Ferries crews for keeping the boats running.
- WSDOT for the free public API.
- Inspired by Google Flights' restrained, fast UX.
