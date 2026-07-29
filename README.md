# 69 Daimond Zone

A dark neon marketing site for 69 Daimond Zone, a top-up service for **Free Fire**, **PUBG Mobile**, **eFootball**, **Mobile Legends** and **Clash of Clans**. Visitors browse per-game price lists and place orders straight through WhatsApp — no checkout, no accounts, just a chat.

## Features

- Dark neon UI with animated grid backdrop, glow effects and Orbitron/Chakra Petch typography
- Expandable price-list cards for all five supported games
- One-tap WhatsApp ordering (`wa.me` deep links with a pre-filled message) on every game, the hero, the support banner and a floating action button
- "How it works" steps and an FAQ section
- 24/7 support callout

## Tech Stack

- [TanStack Start](https://tanstack.com/start) (React 19 + TanStack Router)
- Vite 7
- Tailwind CSS 4
- [lucide-react](https://lucide.dev/) icons
- TypeScript (strict mode)
- Deployed on Netlify

## Running locally

```bash
npm install
npm run dev
```

The dev server runs on the port configured in `vite.config.ts`/`package.json`. Build for production with:

```bash
npm run build
```

## Editing content

- **Prices and games**: edit `src/data/games.ts`
- **WhatsApp number**: edit `src/data/contact.ts`
- **Page copy and layout**: edit `src/routes/index.tsx`
- **Theme colors and animations**: edit `src/styles.css`
