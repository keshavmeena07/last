import Link from 'next/link'

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-navy/10 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
        <Link href="/" className="flex items-center gap-2 font-display text-xl font-semibold text-navy">
          <span className="grid h-8 w-8 place-items-center rounded bg-brand text-sm text-white">P</span>
          PRIME PLOT
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-6 text-sm font-medium md:flex">
          <Link href="/properties">Properties</Link>
          <Link href="/#categories">Categories</Link>
          <Link href="/#how-it-works">How it works</Link>
          <Link href="/#contact">Contact</Link>
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/properties" className="px-2 text-sm font-medium md:hidden">Browse</Link>
          <Link href="/buyer" className="btn-outline">Buyer</Link>
          <Link href="/seller" className="btn-primary">Seller</Link>
        </div>
      </div>
    </header>
  )
}
