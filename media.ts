export const mediaUrl = (path: string) =>
  `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/property-media/${path}`
export const sortedImages = (p: { property_images: { storage_path: string; sort_order: number }[] }) =>
  [...p.property_images].sort((a, b) => a.sort_order - b.sort_order).map((i) => mediaUrl(i.storage_path))
