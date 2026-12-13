import type { Property } from '@/lib/types'
import PropertyCard from './PropertyCard'

export default function PropertyGrid({ items, empty }: { items: Property[]; empty?: string }) {
  if (!items.length)
    return <p className="rounded-xl border border-dashed border-navy/20 p-10 text-center text-navy/60">{empty ?? 'No properties published yet.'}</p>
  return <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{items.map((p) => <PropertyCard key={p.id} p={p} />)}</div>
}
