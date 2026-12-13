'use server'
import { createClient } from '@/lib/supabase/server'
import { waLink } from '@/lib/whatsapp'

export type LeadState = { ok: boolean; error?: string; waUrl?: string }
const s = (f: FormData, k: string) => String(f.get(k) ?? '').trim()

export async function createLead(_prev: LeadState, fd: FormData): Promise<LeadState> {
  if (s(fd, 'website')) return { ok: true } // honeypot: bots fill this hidden field
  const user_type = s(fd, 'user_type') === 'seller' ? 'seller' : 'buyer'
  const full_name = s(fd, 'full_name')
  const city = s(fd, 'city')
  const property_type = s(fd, 'property_type')
  const property_location = s(fd, 'property_location')
  const mobile = s(fd, 'mobile').replace(/\D/g, '').replace(/^(91|0)(?=\d{10}$)/, '')

  if (full_name.length < 2) return { ok: false, error: 'Please enter your full name.' }
  if (!/^[6-9]\d{9}$/.test(mobile)) return { ok: false, error: 'Enter a valid 10-digit mobile number.' }
  if (city.length < 2) return { ok: false, error: 'Please enter your city.' }
  if (!property_type) return { ok: false, error: 'Please choose a property type.' }
  if (user_type === 'seller' && property_location.length < 2) return { ok: false, error: 'Please enter the property location.' }

  const sb = await createClient()
  const { error } = await sb.from('leads').insert({
    full_name, mobile, user_type, city,
    property_location: user_type === 'seller' ? property_location : null,
    property_preference: property_type,
  })
  if (error) return { ok: false, error: 'We could not save your details. Please try again.' }

  const msg = user_type === 'seller'
    ? `Hello Prime Plot Team, I want to list my property on your platform.\n\nName: ${full_name}\nMobile Number: ${mobile}\nProperty Location: ${property_location}, ${city}\nProperty Type: ${property_type}\n\nPlease guide me through the listing process.`
    : `Hello Prime Plot Team, I am looking for a property.\n\nName: ${full_name}\nMobile Number: ${mobile}\nCity: ${city}\nProperty Type: ${property_type}`
  return { ok: true, waUrl: waLink(msg) }
}
