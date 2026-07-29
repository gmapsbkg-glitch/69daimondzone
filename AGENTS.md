# AGENTS.md

This document describes the structure of the 69 Daimond Zone site for developers and AI agents working on this codebase.

## Project Overview

A single-page marketing site for 69 Daimond Zone, a game top-up service for Free Fire, PUBG Mobile, eFootball, Mobile Legends and Clash of Clans. Visitors browse price lists per game and place orders via WhatsApp — there is no in-app checkout or backend order processing.

### Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start |
| Frontend | React 19, TanStack Router v1 |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 + custom CSS (dark neon theme in `src/styles.css`) |
| Icons | lucide-react |
| Language | TypeScript 5.9 (strict mode) |
| Deployment | Netlify |

## Directory Structure

```
├── public
│   ├── favicon.ico
│   └── placeholder.png
├── src
│   ├── data
│   │   ├── games.ts     # Game catalog: id, name, tagline, neon accent colors, price packs
│   │   └── contact.ts   # WhatsApp number + wa.me link helper
│   ├── routes
│   │   ├── __root.tsx   # Root layout: fonts, meta/SEO tags, imports styles.css
│   │   └── index.tsx    # The entire site: nav, hero, price list cards, FAQ, footer
│   ├── router.tsx        # TanStack Router setup
│   └── styles.css        # Neon grid backdrop, glow effects, font imports, CSS variables
├── netlify.toml
├── package.json
├── tsconfig.json          # @/* path alias maps to src/*
└── vite.config.ts
```

## Key Concepts

### Everything lives on one route

`src/routes/index.tsx` renders the whole page as a stack of section components (Nav, Hero, TrustStrip, GamesSection, HowItWorks, SupportBanner, FaqSection, Footer, FloatingWhatsapp). There is no routing beyond `/`.

### Price data is static

`src/data/games.ts` exports an array of games, each with a list of `{ label, price }` packs. To change prices or add a game, edit this file — the UI (accordion cards in `GamesSection`) renders directly from it.

### Ordering flow is WhatsApp-only

`src/data/contact.ts` exports `WHATSAPP_NUMBER` and a `whatsappLink(message)` helper that builds a `wa.me` deep link with a pre-filled message. Every "Order" button on the page uses this helper rather than a form or checkout flow. There is intentionally no database or server function — all "state" is the conversation that happens on WhatsApp after a click.

## Configuration Files

| File | Purpose |
|------|---------|
| `vite.config.ts` | Vite plugins: TanStack Start, Netlify, Tailwind |
| `tsconfig.json` | TypeScript config with `@/*` path alias for `src/*` |
| `netlify.toml` | Build command, output directory, dev server settings |
| `src/styles.css` | Tailwind import + neon theme (CSS variables, glow/scanline/flicker animations, Orbitron/Chakra Petch font imports) |

## Development Commands

```bash
npm run dev      # Start dev server
npm run build    # Production build
```

## Conventions

### Naming
- Components: PascalCase, one file per page (`index.tsx`) with local section components
- Data modules: camelCase exports from `src/data/`
- Routes: kebab-case files, matching TanStack Router file-based routing

### Styling
- Tailwind utility classes for layout/spacing
- CSS custom properties (`--neon-*`, `--bg-*`) in `styles.css` for the color palette — reuse these variables instead of hardcoding hex values in new components
- `font-display` utility class applies the Orbitron display font; body text uses Chakra Petch by default

### TypeScript
- Strict mode enabled
- Import paths use the `@/` alias (e.g. `@/data/games`)
