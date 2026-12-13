'use server'
import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'

type SB = Awaited<ReturnType<typeof createClient>>
const s = (f: FormData, k: string) => String(f.get(k) ?? '').trim()
const n = (f: FormData, k: string) => { const v = s(f, k); return v === '' || isNaN(Number(v)) ? null : Number(v) }
const slugify = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60)
const ext = (f: File) => (f.name.split('.').pop() ?? 'bin').toLowerCase().replace(/[^a-z0-9]/g, '') || 'bin'
// IDs of the seeded property_categories rows
const CATEGORY: Record<string, number> = { residential: 1, commercial: 2, land: 3, agricultural: 5 }
const BUCKET = 'property-media'

// Server-side authorization: every admin action re-checks the session AND the admin role.
async function requireAdmin(): Promise<SB> {
  const sb = await createClient()
  const { data: { user } } = await sb.auth.getUser()
  if (!user) redirect('/admin/login')
  const { data } = await sb.from('profiles').select('id').eq('id', user.id).maybeSingle()
  if (!data) redirect('/admin/login?error=unauthorized')
  return sb
}
const refresh = () => revalidatePath('/', 'layout')

export async function login(fd: FormData) {
  const sb = await createClient()
  const { error } = await sb.auth.signInWithPassword({ email: s(fd, 'email'), password: String(fd.get('password') ?? '') })
  if (error) redirect('/admin/login?error=invalid')
  redirect('/admin')
}

export async function logout() {
  const sb = await createClient()
  await sb.auth.signOut()
  redirect('/admin/login')
}

async function upload(sb: SB, propertyId: string, f: File) {
  const path = `${propertyId}/${crypto.randomUUID()}.${ext(f)}`
  const { error } = await sb.storage.from(BUCKET).upload(path, f, { contentType: f.type || undefined })
  if (error) throw new Error(error.message)
  return path
}

export async function saveProperty(fd: FormData) {
  const sb = await requireAdmin()
  const id = s(fd, 'id')
  const isEdit = id !== ''
  const back = isEdit ? `/admin/properties/${id}/edit` : '/admin/properties/new'
  function fail(msg: string): never { redirect(`${back}?error=${encodeURIComponent(msg)}`) }

  const title = s(fd, 'title'), city = s(fd, 'city'), locality = s(fd, 'locality')
  const segment = s(fd, 'segment'), property_type = s(fd, 'property_type')
  const purpose = s(fd, 'purpose') === 'rent' ? 'rent' : 'sale'
  const status = ['draft', 'published', 'unpublished'].includes(s(fd, 'status')) ? s(fd, 'status') : 'draft'
  if (!title || !city || !locality || !segment || !property_type) fail('Title, city, locality, segment and property type are required.')

  const images = (fd.getAll('images') as File[]).filter((f) => f && f.size > 0)
  const videoFile = fd.get('video') as File | null
  const propertyId = isEdit ? id : crypto.randomUUID()

  let existing: { published_at: string | null; video_path: string | null } | null = null
  let existingImgCount = 0
  if (isEdit) {
    const { data } = await sb.from('properties').select('published_at, video_path').eq('id', id).maybeSingle()
    if (!data) fail('Property not found.')
    existing = data
    const { count } = await sb.from('property_images').select('id', { count: 'exact', head: true }).eq('property_id', id)
    existingImgCount = count ?? 0
  }
  const totalImages = existingImgCount + images.length
  if (totalImages > 3) fail('A property can have at most 3 images. Delete an existing image first.')
  if (status === 'published' && totalImages < 2) fail('Add at least 2 images before publishing.')

  const uploaded: string[] = []
  let videoPath: string | null = null
  try {
    for (const f of images) uploaded.push(await upload(sb, propertyId, f))
    if (videoFile && videoFile.size > 0) videoPath = await upload(sb, propertyId, videoFile)
  } catch (e) {
    await sb.storage.from(BUCKET).remove([...uploaded, ...(videoPath ? [videoPath] : [])])
    fail('Upload failed: ' + (e as Error).message)
  }
  const cleanup = async () => { await sb.storage.from(BUCKET).remove([...uploaded, ...(videoPath ? [videoPath] : [])]) }

  const removeVideo = fd.get('remove_video') === 'on'
  const now = new Date().toISOString()
  const row = {
    title, description: s(fd, 'description') || null, segment, property_type, purpose, city, locality,
    category_id: purpose === 'rent' ? 4 : CATEGORY[segment] ?? null,
    area_size: n(fd, 'area_size'), area_unit: s(fd, 'area_unit') || 'sq ft',
    bedrooms: n(fd, 'bedrooms'), bathrooms: n(fd, 'bathrooms'),
    status, is_featured: fd.get('is_featured') === 'on', updated_at: now,
    published_at: status === 'published' ? existing?.published_at ?? now : existing?.published_at ?? null,
    ...(videoPath ? { video_path: videoPath } : removeVideo ? { video_path: null } : {}),
  }

  if (isEdit) {
    const { error } = await sb.from('properties').update(row).eq('id', id)
    if (error) { await cleanup(); fail(error.message) }
    if ((videoPath || removeVideo) && existing?.video_path) await sb.storage.from(BUCKET).remove([existing.video_path])
  } else {
    const slug = `${slugify(title) || 'property'}-${propertyId.slice(0, 6)}`
    const { error } = await sb.from('properties').insert({ id: propertyId, slug, ...row })
    if (error) { await cleanup(); fail(error.message) }
  }

  const { error: pErr } = await sb.from('property_private').upsert({
    property_id: propertyId, expected_price: n(fd, 'expected_price'), seller_name: s(fd, 'seller_name') || null,
    seller_phone: s(fd, 'seller_phone').replace(/\D/g, '') || null, admin_notes: s(fd, 'admin_notes') || null,
  })
  if (pErr) fail(pErr.message)

  if (uploaded.length) {
    const { error } = await sb.from('property_images').insert(uploaded.map((storage_path, i) => ({ property_id: propertyId, storage_path, sort_order: existingImgCount + i })))
    if (error) { await cleanup(); fail(error.message) }
  }
  refresh()
  redirect('/admin/properties')
}

export async function setStatus(fd: FormData) {
  const sb = await requireAdmin()
  const id = s(fd, 'id'), to = s(fd, 'to')
  if (!['published', 'unpublished', 'draft'].includes(to)) return
  if (to === 'published') {
    const { count } = await sb.from('property_images').select('id', { count: 'exact', head: true }).eq('property_id', id)
    if ((count ?? 0) < 2) redirect('/admin/properties?error=' + encodeURIComponent('Add at least 2 images before publishing.'))
    await sb.from('properties').update({ published_at: new Date().toISOString() }).eq('id', id).is('published_at', null)
  }
  await sb.from('properties').update({ status: to, updated_at: new Date().toISOString() }).eq('id', id)
  refresh()
}

export async function setFeatured(fd: FormData) {
  const sb = await requireAdmin()
  await sb.from('properties').update({ is_featured: s(fd, 'to') === '1' }).eq('id', s(fd, 'id'))
  refresh()
}

export async function deleteProperty(fd: FormData) {
  const sb = await requireAdmin()
  const id = s(fd, 'id')
  const { data: imgs } = await sb.from('property_images').select('storage_path').eq('property_id', id)
  const { data: p } = await sb.from('properties').select('video_path').eq('id', id).maybeSingle()
  const files = [...(imgs ?? []).map((i) => i.storage_path), ...(p?.video_path ? [p.video_path] : [])]
  if (files.length) await sb.storage.from(BUCKET).remove(files)
  await sb.from('properties').delete().eq('id', id)
  refresh()
}

export async function deleteImage(fd: FormData) {
  const sb = await requireAdmin()
  const imageId = s(fd, 'image_id'), propertyId = s(fd, 'property_id')
  const { data } = await sb.from('property_images').select('storage_path').eq('id', imageId).maybeSingle()
  if (data) await sb.storage.from(BUCKET).remove([data.storage_path])
  await sb.from('property_images').delete().eq('id', imageId)
  refresh()
  redirect(`/admin/properties/${propertyId}/edit`)
}
