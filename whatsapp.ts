import { WHATSAPP, SITE_URL } from './constants'
export const waLink = (msg: string) => (WHATSAPP ? `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}` : '')
export const telLink = () => (WHATSAPP ? `tel:+${WHATSAPP}` : '')
export const inquiryMessage = (p: { title: string; locality: string; city: string; slug: string }) =>
  `Hello Prime Plot Team, I am interested in "${p.title}" (${p.locality}, ${p.city}). Please share the price and details.\n${SITE_URL}/properties/${p.slug}`
