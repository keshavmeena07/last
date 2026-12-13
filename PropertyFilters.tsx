import { PROPERTY_TYPES, SEGMENTS } from '@/lib/constants'
import type { Filters } from '@/lib/queries'

export default function PropertyFilters({ values }: { values: Filters }) {
  return (
    <form action="/properties" className="grid gap-3 rounded-xl border border-navy/10 bg-white p-4 sm:grid-cols-2 lg:grid-cols-4">
      <div><label className="label" htmlFor="city">City</label><input id="city" name="city" defaultValue={values.city} className="input" placeholder="e.g. Indore" /></div>
      <div><label className="label" htmlFor="q">Location / Locality</label><input id="q" name="q" defaultValue={values.q} className="input" placeholder="e.g. Vijay Nagar" /></div>
      <div><label className="label" htmlFor="type">Property type</label>
        <select id="type" name="type" defaultValue={values.type ?? ''} className="input"><option value="">All types</option>{PROPERTY_TYPES.map((t) => <option key={t}>{t}</option>)}</select></div>
      <div><label className="label" htmlFor="segment">Residential / Commercial</label>
        <select id="segment" name="segment" defaultValue={values.segment ?? ''} className="input"><option value="">All</option>{SEGMENTS.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}</select></div>
      <div><label className="label" htmlFor="purpose">Buy / Rent</label>
        <select id="purpose" name="purpose" defaultValue={values.purpose ?? ''} className="input"><option value="">Buy or Rent</option><option value="sale">Buy</option><option value="rent">Rent</option></select></div>
      <div><label className="label" htmlFor="bhk">BHK</label>
        <select id="bhk" name="bhk" defaultValue={values.bhk ?? ''} className="input"><option value="">Any</option><option value="1">1 BHK</option><option value="2">2 BHK</option><option value="3">3 BHK</option><option value="4">4+ BHK</option></select></div>
      <div className="flex items-end gap-2 sm:col-span-2">
        <button className="btn-navy flex-1" type="submit">Search</button>
        <a href="/properties" className="btn-outline">Reset</a>
      </div>
    </form>
  )
}
