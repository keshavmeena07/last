import Link from 'next/link'
import Image from 'next/image'
import type { Property } from '@/lib/types'
import { sortedImages } from '@/lib/media'
import { inquiryMessage, telLink, waLink } from '@/lib/whatsapp'

export default function PropertyCard({ p }: { p: Property }) {
  const img = sortedImages(p)[0]
  const wa = waLink(inquiryMessage(p))
  const tel = telLink()
  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-navy/10 bg-white shadow-sm">
      <Link href={`/properties/${p.slug}`} className="block">
        <div className="relative aspect-[4/3] bg-navy/5">
          {img ? (
            <Image src={img} alt={p.title} fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover" />
          ) : (
            <span className="absolute inset-0 grid place-items-center text-sm text-navy/40">No photo</span>
          )}
          {p.is_featured && <span className="absolute left-3 top-3 rounded bg-brand px-2 py-1 text-xs font-semibold text-white">Featured</span>}
          <span className="absolute right-3 top-3 rounded bg-white/95 px-2 py-1 text-xs font-medium">{p.purpose === 'rent' ? 'For Rent' : 'For Sale'}</span>
        </div>
        <div className="p-4">
          <h3 className="font-display text-lg font-semibold leading-snug">{p.title}</h3>
          <p className="mt-1 text-sm text-navy/70">{p.locality}, {p.city}</p>
          <p className="mt-2 text-sm text-navy/70">
            {p.property_type}{p.area_size ? ` · ${p.area_size} ${p.area_unit ?? ''}` : ''}{p.bedrooms ? ` · ${p.bedrooms} BHK` : ''}
          </p>
          <p className="mt-3 text-sm font-semibold text-brand">Contact for Price</p>
        </div>
      </Link>
      {(wa || tel) && (
        <div className="mt-auto flex gap-2 px-4 pb-4">
          {wa && <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-primary flex-1">WhatsApp</a>}
          {tel && <a href={tel} className="btn-outline flex-1">Call</a>}
        </div>
      )}
    </article>
  )
}
