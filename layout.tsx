import type { Metadata } from 'next'
import { Fraunces, Figtree } from 'next/font/google'
import './globals.css'
import { SITE_NAME, SITE_URL, TAGLINE } from '@/lib/constants'

const display = Fraunces({ subsets: ['latin'], variable: '--font-display' })
const body = Figtree({ subsets: ['latin'], variable: '--font-body' })

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${SITE_NAME} | ${TAGLINE}`, template: `%s | ${SITE_NAME}` },
  description: 'Discover properties and connect directly with property owners. Residential, commercial, plots, rentals and agricultural land.',
  openGraph: { siteName: SITE_NAME, type: 'website' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="font-sans">
        {children}
      </body>
    </html>
  )
}
