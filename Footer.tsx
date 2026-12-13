import Link from 'next/link'
import { TAGLINE } from '@/lib/constants'

export default function Footer() {
  return (
    <footer className="mt-20 bg-navy text-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-3">
        <div>
          <p className="font-display text-xl font-semibold">PRIME PLOT</p>
          <p className="mt-2 max-w-xs text-sm text-white/70">{TAGLINE}</p>
        </div>
        <nav aria-label="Footer" className="grid gap-2 text-sm text-white/80">
          <Link href="/info/about">About Us</Link>
          <Link href="/info/contact">Contact</Link>
          <Link href="/info/privacy">Privacy Policy</Link>
          <Link href="/info/terms">Terms</Link>
        </nav>
        <p className="text-sm text-white/60">
          Prices are shared directly by the owner or our team. Listings are added by the Prime Plot team.
        </p>
      </div>
      <p className="border-t border-white/10 py-4 text-center text-xs text-white/50">© {new Date().getFullYear()} PRIME PLOT. All rights reserved.</p>
    </footer>
  )
}
