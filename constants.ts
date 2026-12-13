export const SITE_NAME = 'PRIME PLOT'
export const TAGLINE = 'Find Your Property. Connect Directly.'
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'
export const WHATSAPP = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '').replace(/\D/g, '')

export const PROPERTY_TYPES = [
  'Flat / Apartment', 'House / Villa', 'Plot', 'Shop', 'Office', 'Warehouse', 'Agricultural Land', 'Rental Room / PG',
]
export const SEGMENTS = [
  { value: 'residential', label: 'Residential' },
  { value: 'commercial', label: 'Commercial' },
  { value: 'land', label: 'Plots / Land' },
  { value: 'agricultural', label: 'Agricultural Land' },
]
export const CATEGORY_LINKS = [
  { label: 'Residential', href: '/properties?segment=residential', hint: 'Flats, houses, villas' },
  { label: 'Commercial', href: '/properties?segment=commercial', hint: 'Shops, offices, warehouses' },
  { label: 'Plots / Land', href: '/properties?segment=land', hint: 'Ready plots and land' },
  { label: 'Rental Properties', href: '/properties?purpose=rent', hint: 'Homes and spaces on rent' },
  { label: 'Agricultural Land', href: '/properties?segment=agricultural', hint: 'Farmland and orchards' },
]
