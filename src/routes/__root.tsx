import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'


import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: '69 Daimond Zone — Instant Game Top-up | Free Fire, PUBG, eFootball, ML, CoC',
      },
      {
        name: 'description',
        content:
          '69 Daimond Zone is your instant top-up hub for Free Fire, PUBG Mobile, eFootball, Mobile Legends and Clash of Clans. Order on WhatsApp, get delivery in minutes, 24/7 support.',
      },
    ],
    links: [
      {
        rel: 'icon',
        href: '/favicon.ico',
      },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}
