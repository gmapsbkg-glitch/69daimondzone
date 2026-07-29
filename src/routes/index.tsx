import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { MessageCircle, Zap, ShieldCheck, Clock, Gamepad2, ChevronDown, Sparkles } from 'lucide-react'
import games from '@/data/games'
import { WHATSAPP_NUMBER, whatsappLink } from '@/data/contact'

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  return (
    <div className="relative min-h-screen">
      <Backdrop />
      <Nav />
      <Hero />
      <TrustStrip />
      <GamesSection />
      <HowItWorks />
      <SupportBanner />
      <FaqSection />
      <Footer />
      <FloatingWhatsapp />
    </div>
  )
}

function Backdrop() {
  return (
    <>
      <div className="neon-grid" />
      <div
        className="neon-glow-orb"
        style={{ width: 480, height: 480, top: -120, left: -120, background: 'var(--neon-violet)' }}
      />
      <div
        className="neon-glow-orb"
        style={{ width: 420, height: 420, top: 200, right: -140, background: 'var(--neon-pink)' }}
      />
      <div
        className="neon-glow-orb"
        style={{ width: 380, height: 380, bottom: -160, left: '40%', background: 'var(--neon-cyan)' }}
      />
    </>
  )
}

function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-[#05050a]/70 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-5 py-4">
        <a href="#top" className="flex items-center gap-2 font-display font-black text-xl tracking-wide">
          <span className="text-2xl">💎</span>
          <span>
            69 <span className="text-glow-pink" style={{ color: 'var(--neon-pink)' }}>Daimond</span>{' '}
            <span className="text-glow-cyan" style={{ color: 'var(--neon-cyan)' }}>Zone</span>
          </span>
        </a>
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[color:var(--text-dim)]">
          <a href="#games" className="hover:text-white transition-colors">Games</a>
          <a href="#how" className="hover:text-white transition-colors">How it works</a>
          <a href="#faq" className="hover:text-white transition-colors">FAQ</a>
          <a href="#support" className="hover:text-white transition-colors">Support</a>
        </nav>
        <a
          href={whatsappLink('Hi 69 Daimond Zone! I want to top-up.')}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold text-black"
          style={{ background: 'linear-gradient(135deg, #39ff88, #2fe5ff)' }}
        >
          <MessageCircle size={16} strokeWidth={2.5} />
          <span className="hidden sm:inline">Order Now</span>
        </a>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section id="top" className="relative px-5 pt-16 pb-24 md:pt-24 md:pb-32">
      <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
        <div className="reveal inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold tracking-wide text-[color:var(--text-dim)] mb-6">
          <Sparkles size={14} style={{ color: 'var(--neon-amber)' }} />
          BANGLADESH'S FASTEST TOP-UP HUB
        </div>
        <h1
          className="reveal font-display font-black text-4xl sm:text-6xl md:text-7xl leading-[1.05] max-w-4xl"
          style={{ animationDelay: '0.08s' }}
        >
          Power up your game.{' '}
          <span className="block mt-2" style={{ color: 'var(--neon-cyan)' }}>
            <span className="text-glow-cyan">Instantly.</span>
          </span>
        </h1>
        <p
          className="reveal mt-6 max-w-2xl text-base md:text-lg text-[color:var(--text-dim)]"
          style={{ animationDelay: '0.16s' }}
        >
          Diamonds, UC, coins and gems for Free Fire, PUBG Mobile, eFootball, Mobile Legends and
          Clash of Clans — ordered on WhatsApp, delivered in minutes, supported around the clock.
        </p>
        <div className="reveal mt-10 flex flex-col sm:flex-row gap-4" style={{ animationDelay: '0.24s' }}>
          <a
            href={whatsappLink('Hi 69 Daimond Zone! I want to top-up.')}
            target="_blank"
            rel="noreferrer"
            className="whatsapp-pulse flex items-center justify-center gap-2 rounded-xl px-8 py-4 font-bold text-black text-lg"
            style={{ background: 'linear-gradient(135deg, #39ff88, #2fe5ff)', '--glow-color': 'rgba(57,255,136,0.5)' } as any}
          >
            <MessageCircle size={22} strokeWidth={2.5} />
            Chat on WhatsApp
          </a>
          <a
            href="#games"
            className="flex items-center justify-center gap-2 rounded-xl px-8 py-4 font-bold text-lg border-2"
            style={{ borderColor: 'var(--neon-violet)', color: '#eef0fb' }}
          >
            <Gamepad2 size={22} />
            View Price List
          </a>
        </div>
        <p className="reveal mt-5 text-sm text-[color:var(--text-dim)]" style={{ animationDelay: '0.3s' }}>
          📱 WhatsApp: <span className="text-white font-semibold">{WHATSAPP_NUMBER}</span> — replies in under 5 minutes
        </p>
      </div>
    </section>
  )
}

function TrustStrip() {
  const items = [
    { icon: Zap, label: 'Instant Delivery', color: 'var(--neon-amber)' },
    { icon: ShieldCheck, label: '100% Secure Payments', color: 'var(--neon-lime)' },
    { icon: Clock, label: '24/7 Live Support', color: 'var(--neon-cyan)' },
    { icon: Gamepad2, label: '5 Games Supported', color: 'var(--neon-pink)' },
  ]
  return (
    <section className="border-y border-white/5 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 divide-x divide-white/5">
        {items.map((item) => (
          <div key={item.label} className="flex items-center gap-3 px-6 py-6 justify-center">
            <item.icon size={22} style={{ color: item.color }} />
            <span className="text-sm font-semibold text-[color:var(--text-dim)]">{item.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

function GamesSection() {
  return (
    <section id="games" className="px-5 py-24 md:py-32">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-display font-black text-3xl md:text-5xl">
            Choose your <span style={{ color: 'var(--neon-violet)' }}>battlefield</span>
          </h2>
          <p className="mt-4 text-[color:var(--text-dim)] max-w-xl mx-auto">
            Tap a game to see live prices. Every pack is delivered by hand within minutes of payment.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {games.map((game, i) => (
            <GameCard key={game.id} game={game} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

function GameCard({ game, index }: { game: (typeof games)[number]; index: number }) {
  const [open, setOpen] = useState(index === 0)

  return (
    <div
      className="card-glow reveal relative overflow-hidden rounded-2xl border bg-[color:var(--bg-panel)] p-6"
      style={{
        borderColor: open ? game.accent : 'rgba(255,255,255,0.08)',
        boxShadow: open ? `0 0 40px -10px ${game.glow}` : 'none',
        animationDelay: `${index * 0.06}s`,
      }}
    >
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between text-left"
      >
        <div className="flex items-center gap-4">
          <div
            className="flex items-center justify-center w-14 h-14 rounded-xl text-2xl float"
            style={{ background: `${game.accent}1a`, border: `1px solid ${game.accent}55`, animationDelay: `${index * 0.3}s` }}
          >
            {game.emoji}
          </div>
          <div>
            <h3 className="font-display font-bold text-xl">{game.name}</h3>
            <p className="text-sm text-[color:var(--text-dim)]">{game.tagline}</p>
          </div>
        </div>
        <ChevronDown
          size={20}
          className="transition-transform duration-300 shrink-0"
          style={{ transform: open ? 'rotate(180deg)' : 'rotate(0deg)', color: game.accent }}
        />
      </button>

      {open && (
        <div className="mt-5 pt-5 border-t border-white/10 grid grid-cols-2 gap-3">
          {game.packs.map((pack) => (
            <a
              key={pack.label}
              href={whatsappLink(`Hi! I want to order ${pack.label} for ${game.name} (${pack.price}).`)}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between rounded-lg px-3 py-2.5 bg-white/[0.03] hover:bg-white/[0.07] border border-white/5 transition-colors"
            >
              <span className="text-sm text-[color:var(--text-dim)] group-hover:text-white">{pack.label}</span>
              <span className="text-sm font-bold" style={{ color: game.accent }}>{pack.price}</span>
            </a>
          ))}
        </div>
      )}

      {open && (
        <a
          href={whatsappLink(`Hi! I want to top-up ${game.name}. Please share the payment details.`)}
          target="_blank"
          rel="noreferrer"
          className="mt-4 flex items-center justify-center gap-2 w-full rounded-lg py-3 font-bold text-sm text-black"
          style={{ background: game.accent }}
        >
          <MessageCircle size={16} strokeWidth={2.5} />
          Order {game.name} on WhatsApp
        </a>
      )}
    </div>
  )
}

function HowItWorks() {
  const steps = [
    { n: '01', title: 'Message us on WhatsApp', desc: 'Tell us the game and package you want.' },
    { n: '02', title: 'Send your Player ID', desc: 'Share your in-game ID and confirm payment method.' },
    { n: '03', title: 'Pay via bKash / Nagad / Card', desc: 'We send secure payment instructions instantly.' },
    { n: '04', title: 'Get topped up in minutes', desc: 'Your diamonds, UC, coins or gems land in-game fast.' },
  ]
  return (
    <section id="how" className="px-5 py-24 md:py-32 bg-white/[0.02] border-y border-white/5">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-display font-black text-3xl md:text-5xl text-center mb-16">
          How it <span style={{ color: 'var(--neon-cyan)' }}>works</span>
        </h2>
        <div className="grid gap-8 md:grid-cols-4">
          {steps.map((step) => (
            <div key={step.n} className="relative">
              <div
                className="font-display font-black text-5xl mb-4 opacity-40"
                style={{ color: 'var(--neon-violet)' }}
              >
                {step.n}
              </div>
              <h3 className="font-bold text-lg mb-2">{step.title}</h3>
              <p className="text-sm text-[color:var(--text-dim)]">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function SupportBanner() {
  return (
    <section id="support" className="px-5 py-24">
      <div className="max-w-5xl mx-auto relative overflow-hidden rounded-3xl border border-white/10 bg-[color:var(--bg-panel-2)] p-10 md:p-14 text-center scanline">
        <div className="badge-24-7 inline-flex items-center justify-center w-20 h-20 rounded-full mb-6 p-1">
          <div className="w-full h-full rounded-full bg-[color:var(--bg-panel-2)] flex items-center justify-center font-display font-black text-lg">
            24/7
          </div>
        </div>
        <h2 className="font-display font-black text-3xl md:text-4xl mb-4 flicker">
          Real humans. <span style={{ color: 'var(--neon-lime)' }}>Real fast.</span>
        </h2>
        <p className="text-[color:var(--text-dim)] max-w-xl mx-auto mb-8">
          Our support team is online day and night — order at 3 AM or during a tournament finals,
          we'll get your top-up delivered without the wait.
        </p>
        <a
          href={whatsappLink('Hi! I need help with a top-up order.')}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-xl px-8 py-4 font-bold text-black"
          style={{ background: 'linear-gradient(135deg, #39ff88, #2fe5ff)' }}
        >
          <MessageCircle size={20} strokeWidth={2.5} />
          Talk to Support Now
        </a>
      </div>
    </section>
  )
}

function FaqSection() {
  const faqs = [
    {
      q: 'How fast is delivery?',
      a: 'Most orders are delivered within 5–15 minutes after payment confirmation, any time of day.',
    },
    {
      q: 'What payment methods do you accept?',
      a: 'bKash, Nagad, Rocket and select cards. Full instructions are sent over WhatsApp after you order.',
    },
    {
      q: 'Is my account safe?',
      a: 'Yes. We only ever ask for your Player ID/Zone ID — never your password.',
    },
    {
      q: 'Which games can I top up?',
      a: 'Free Fire, PUBG Mobile, eFootball, Mobile Legends and Clash of Clans, with more coming soon.',
    },
  ]
  return (
    <section id="faq" className="px-5 py-24 md:py-32">
      <div className="max-w-3xl mx-auto">
        <h2 className="font-display font-black text-3xl md:text-5xl text-center mb-12">
          Frequently asked
        </h2>
        <div className="flex flex-col gap-4">
          {faqs.map((faq) => (
            <FaqItem key={faq.q} q={faq.q} a={faq.a} />
          ))}
        </div>
      </div>
    </section>
  )
}

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="rounded-xl border border-white/10 bg-[color:var(--bg-panel)] overflow-hidden">
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between px-5 py-4 text-left font-semibold"
      >
        {q}
        <ChevronDown
          size={18}
          className="transition-transform duration-300 shrink-0"
          style={{ transform: open ? 'rotate(180deg)' : 'rotate(0deg)', color: 'var(--neon-cyan)' }}
        />
      </button>
      {open && <div className="px-5 pb-4 text-sm text-[color:var(--text-dim)]">{a}</div>}
    </div>
  )
}

function Footer() {
  return (
    <footer className="px-5 py-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="font-display font-black text-lg">
          💎 69 <span style={{ color: 'var(--neon-pink)' }}>Daimond</span>{' '}
          <span style={{ color: 'var(--neon-cyan)' }}>Zone</span>
        </div>
        <p className="text-sm text-[color:var(--text-dim)] text-center">
          Free Fire · PUBG Mobile · eFootball · Mobile Legends · Clash of Clans
        </p>
        <a
          href={whatsappLink('Hi 69 Daimond Zone! I want to top-up.')}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 text-sm font-semibold"
          style={{ color: 'var(--neon-lime)' }}
        >
          <MessageCircle size={16} />
          {WHATSAPP_NUMBER}
        </a>
      </div>
      <p className="text-center text-xs text-[color:var(--text-dim)] mt-8">
        © {new Date().getFullYear()} 69 Daimond Zone. Not affiliated with Garena, PUBG Corporation, KONAMI,
        Moonton or Supercell. All trademarks belong to their respective owners.
      </p>
    </footer>
  )
}

function FloatingWhatsapp() {
  return (
    <a
      href={whatsappLink('Hi 69 Daimond Zone! I want to top-up.')}
      target="_blank"
      rel="noreferrer"
      className="whatsapp-pulse fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 rounded-full text-black shadow-2xl"
      style={{ background: 'linear-gradient(135deg, #39ff88, #2fe5ff)', '--glow-color': 'rgba(57,255,136,0.5)' } as any}
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle size={26} strokeWidth={2.5} />
    </a>
  )
}
