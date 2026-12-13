export type Property = {
  id: string; slug: string; title: string; description: string | null
  segment: string; property_type: string; purpose: 'sale' | 'rent'
  city: string; locality: string; area_size: number | null; area_unit: string | null
  bedrooms: number | null; bathrooms: number | null; video_path: string | null
  status: 'draft' | 'published' | 'unpublished'; is_featured: boolean
  published_at: string | null; created_at: string
  property_images: { storage_path: string; sort_order: number }[]
}
export type Lead = {
  id: string; full_name: string; mobile: string; user_type: 'buyer' | 'seller'
  city: string; property_location: string | null; property_preference: string; created_at: string
}
