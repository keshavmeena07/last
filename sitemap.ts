import type { MetadataRoute } from 'next'
import { createClient } from '@/lib/supabase/server'
import { SITE_URL } from '@/lib/constants'

export const dynamic = 'force-dynamic'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const sb = await createClient()
  const { data } = await sb.from('properties').select('slug, updated_at').eq('status', 'published')
  const base = ['', '/properties', '/buyer', '/seller', '/info/about', '/info/contact', '/info/privacy', '/info/terms']
    .map((p) => ({ url: `${SITE_URL}${p}`, changeFrequency: 'weekly' as const }))
  const props = (data ?? []).map((p) => ({ url: `${SITE_URL}/properties/${p.slug}`, lastModified: p.updated_at, changeFrequency: 'weekly' as const }))
  return [...base, ...props]
}
