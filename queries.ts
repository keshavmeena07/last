import { createClient } from '@/lib/supabase/server'
import type { Property } from '@/lib/types'

export type Filters = { city?: string; q?: string; type?: string; segment?: string; purpose?: string; bhk?: string }
const clean = (s: string) => s.replace(/[%_,()]/g, '').trim()
const SELECT = '*, property_images(storage_path, sort_order)'

export async function getProperties(f: Filters = {}, limit?: number, featuredOnly = false) {
  const sb = await createClient()
  let q = sb.from('properties').select(SELECT).eq('status', 'published')
  if (f.city && clean(f.city)) q = q.ilike('city', `%${clean(f.city)}%`)
  if (f.q && clean(f.q)) q = q.ilike('locality', `%${clean(f.q)}%`)
  if (f.type) q = q.eq('property_type', f.type)
  if (f.segment) q = q.eq('segment', f.segment)
  if (f.purpose) q = q.eq('purpose', f.purpose)
  if (f.bhk) q = f.bhk === '4' ? q.gte('bedrooms', 4) : q.eq('bedrooms', Number(f.bhk))
  if (featuredOnly) q = q.eq('is_featured', true)
  q = q.order('is_featured', { ascending: false }).order('published_at', { ascending: false })
  if (limit) q = q.limit(limit)
  const { data } = await q
  return (data ?? []) as Property[]
}

export async function getProperty(slug: string) {
  const sb = await createClient()
  const { data } = await sb.from('properties').select(SELECT).eq('slug', slug).eq('status', 'published').maybeSingle()
  return data as Property | null
}

export async function getSimilar(p: Property) {
  const sb = await createClient()
  const { data } = await sb.from('properties').select(SELECT).eq('status', 'published')
    .neq('id', p.id).or(`city.eq.${clean(p.city)},segment.eq.${p.segment}`).limit(3)
  return (data ?? []) as Property[]
}
