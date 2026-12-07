# FOUND. — Campus Lost & Found

Report a lost or found item on campus in 15 seconds and get it back in days.

## Features

- **Live Feed** — Real-time lost/found items with category filtering
- **Swipe Deck** — Tinder-style matching for found items
- **Report Flow** — 15-second reporting with photo, location, and secret hint
- **Command Palette** — `⌘K` to search items instantly
- **Item Detail** — Claim workflow with verification

## Tech Stack

- **Framework:** TanStack Start (React + SSR)
- **Styling:** Tailwind CSS v4
- **State:** TanStack Query + Router
- **Animations:** Framer Motion
- **Search:** Fuse.js
- **Deploy:** Cloudflare Workers (via Nitro)

## Development

```bash
# Install deps
npm install

# Start dev server
npm run dev

# Run tests
npm test

# Production build
npm run build

# Preview production build
npm run preview
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server (port 8080) |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |
| `npm run format` | Format with Prettier |
| `npm run test` | Run Vitest tests |

## Deploy

Configured for **Cloudflare Workers** via Nitro preset:

```bash
npm run build
npx nitro deploy --prebuilt
```

Or connect the GitHub repo to Cloudflare Pages for auto-deploys.

---

Built for **LLOYD Hackathon** — Problem Statement 2
