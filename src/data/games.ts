export interface PricePack {
  label: string
  price: string
}

export interface Game {
  id: string
  name: string
  tagline: string
  accent: string
  glow: string
  emoji: string
  packs: Array<PricePack>
}

const games: Array<Game> = [
  {
    id: 'free-fire',
    name: 'Free Fire',
    tagline: 'Diamonds delivered in minutes',
    accent: '#ff2f6e',
    glow: 'rgba(255, 47, 110, 0.55)',
    emoji: '🔥',
    packs: [
      { label: '25 Diamonds', price: '৳25' },
      { label: '100 Diamonds', price: '৳95' },
      { label: '310 Diamonds', price: '৳285' },
      { label: '520 Diamonds', price: '৳470' },
      { label: '1060 Diamonds', price: '৳930' },
      { label: 'Weekly Membership', price: '৳150' },
    ],
  },
  {
    id: 'pubg-mobile',
    name: 'PUBG Mobile',
    tagline: 'UC top-up, zero hassle',
    accent: '#2fe5ff',
    glow: 'rgba(47, 229, 255, 0.55)',
    emoji: '🎯',
    packs: [
      { label: '60 UC', price: '৳85' },
      { label: '325 UC', price: '৳420' },
      { label: '660 UC', price: '৳820' },
      { label: '1800 UC', price: '৳2150' },
      { label: '3850 UC', price: '৳4400' },
      { label: 'Royale Pass', price: '৳900' },
    ],
  },
  {
    id: 'efootball',
    name: 'eFootball',
    tagline: 'Coins for your dream squad',
    accent: '#8b5cff',
    glow: 'rgba(139, 92, 255, 0.55)',
    emoji: '⚽',
    packs: [
      { label: '100 Coins', price: '৳140' },
      { label: '310 Coins', price: '৳400' },
      { label: '525 Coins', price: '৳650' },
      { label: '1050 Coins', price: '৳1250' },
      { label: '2200 Coins', price: '৳2500' },
      { label: 'Best XI Pack', price: '৳600' },
    ],
  },
  {
    id: 'mobile-legends',
    name: 'Mobile Legends',
    tagline: 'Diamonds for every rank push',
    accent: '#ffb020',
    glow: 'rgba(255, 176, 32, 0.55)',
    emoji: '🛡️',
    packs: [
      { label: '86 Diamonds', price: '৳110' },
      { label: '172 Diamonds', price: '৳210' },
      { label: '257 Diamonds', price: '৳310' },
      { label: '706 Diamonds', price: '৳820' },
      { label: '2195 Diamonds', price: '৳2450' },
      { label: 'Weekly Pass', price: '৳180' },
    ],
  },
  {
    id: 'clash-of-clans',
    name: 'Clash of Clans',
    tagline: 'Gems to speed up your base',
    accent: '#39ff88',
    glow: 'rgba(57, 255, 136, 0.55)',
    emoji: '🏰',
    packs: [
      { label: '80 Gems', price: '৳100' },
      { label: '500 Gems', price: '৳580' },
      { label: '1200 Gems', price: '৳1350' },
      { label: '2500 Gems', price: '৳2700' },
      { label: '6500 Gems', price: '৳6900' },
      { label: 'Gold Pass', price: '৳420' },
    ],
  },
]

export default games
