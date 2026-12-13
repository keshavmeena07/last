'use client'
import { useActionState } from 'react'
import { createLead, type LeadState } from '@/actions/leads'
import { PROPERTY_TYPES } from '@/lib/constants'

export default function LeadForm({ type }: { type: 'buyer' | 'seller' }) {
  const [state, action, pending] = useActionState<LeadState, FormData>(createLead, { ok: false })
  const seller = type === 'seller'

  if (state.ok)
    return (
      <div role="status" className="rounded-xl border border-brand/30 bg-brand-light p-6">
        <h2 className="font-display text-2xl font-semibold">{seller ? 'Request received' : 'Registration successful'}</h2>
        <p className="mt-2 text-navy/80">
          {seller ? 'Send your property photos and videos on WhatsApp. Our team will collect the details and publish your listing.' : 'You can now browse all properties, or message our team on WhatsApp.'}
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          {state.waUrl && <a href={state.waUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">{seller ? 'Send details on WhatsApp' : 'Contact on WhatsApp'}</a>}
          {!seller && <a href="/properties" className="btn-navy">Browse properties</a>}
        </div>
      </div>
    )

  return (
    <form action={action} className="grid gap-4" noValidate>
      <input type="hidden" name="user_type" value={type} />
      <div className="hidden" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <div><label className="label" htmlFor="full_name">Full name</label><input id="full_name" name="full_name" required autoComplete="name" className="input" /></div>
      <div><label className="label" htmlFor="mobile">Mobile number</label><input id="mobile" name="mobile" required inputMode="tel" autoComplete="tel" placeholder="10-digit number" className="input" /></div>
      <div><label className="label" htmlFor="city">{seller ? 'City' : 'City / Preferred location'}</label><input id="city" name="city" required className="input" /></div>
      {seller && <div><label className="label" htmlFor="property_location">Property location</label><input id="property_location" name="property_location" required placeholder="Area, locality" className="input" /></div>}
      <div><label className="label" htmlFor="property_type">{seller ? 'Property type' : 'Property type interested in'}</label>
        <select id="property_type" name="property_type" required defaultValue="" className="input"><option value="" disabled>Select type</option>{PROPERTY_TYPES.map((t) => <option key={t}>{t}</option>)}</select></div>
      {state.error && <p role="alert" className="text-sm font-medium text-red-700">{state.error}</p>}
      <button type="submit" disabled={pending} className="btn-primary">{pending ? 'Saving…' : seller ? 'Register as seller' : 'Register as buyer'}</button>
    </form>
  )
}
