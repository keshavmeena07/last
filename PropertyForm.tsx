import { PROPERTY_TYPES, SEGMENTS } from '@/lib/constants'
import { mediaUrl } from '@/lib/media'
import { deleteImage, saveProperty } from '@/actions/admin'
import ConfirmButton from './ConfirmButton'

type Img = { id: string; storage_path: string }
type P = Record<string, any> | null

export default function PropertyForm({ p, priv, images, error }: { p?: P; priv?: P; images?: Img[]; error?: string }) {
  const v = (k: string) => (p?.[k] ?? '') as string | number
  const f = (k: string) => (priv?.[k] ?? '') as string | number
  return (
    <div>
      {error && <p role="alert" className="mb-4 rounded-lg bg-red-50 p-3 text-sm font-medium text-red-700">{error}</p>}
      {images && images.length > 0 && (
        <div className="mb-6">
          <p className="label">Current images ({images.length}/3)</p>
          <div className="flex flex-wrap gap-3">
            {images.map((i) => (
              <form key={i.id} action={deleteImage} className="w-32">
                <input type="hidden" name="image_id" value={i.id} /><input type="hidden" name="property_id" value={p?.id} />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={mediaUrl(i.storage_path)} alt="" className="h-24 w-32 rounded object-cover" />
                <ConfirmButton message="Delete this image?" className="mt-1 text-xs font-semibold text-red-700">Delete</ConfirmButton>
              </form>
            ))}
          </div>
        </div>
      )}
      <form action={saveProperty} className="grid gap-4 sm:grid-cols-2">
        {p?.id && <input type="hidden" name="id" value={p.id} />}
        <div className="sm:col-span-2"><label className="label" htmlFor="title">Property title *</label><input id="title" name="title" required defaultValue={v('title')} className="input" /></div>
        <div><label className="label" htmlFor="city">City *</label><input id="city" name="city" required defaultValue={v('city')} className="input" /></div>
        <div><label className="label" htmlFor="locality">Locality *</label><input id="locality" name="locality" required defaultValue={v('locality')} className="input" /></div>
        <div><label className="label" htmlFor="segment">Category *</label>
          <select id="segment" name="segment" required defaultValue={v('segment') || 'residential'} className="input">{SEGMENTS.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}</select></div>
        <div><label className="label" htmlFor="property_type">Property type *</label>
          <select id="property_type" name="property_type" required defaultValue={v('property_type') || PROPERTY_TYPES[0]} className="input">{PROPERTY_TYPES.map((t) => <option key={t}>{t}</option>)}</select></div>
        <div><label className="label" htmlFor="purpose">For</label>
          <select id="purpose" name="purpose" defaultValue={v('purpose') || 'sale'} className="input"><option value="sale">Sale</option><option value="rent">Rent</option></select></div>
        <div className="grid grid-cols-2 gap-2">
          <div><label className="label" htmlFor="area_size">Area / size</label><input id="area_size" name="area_size" type="number" step="any" defaultValue={v('area_size')} className="input" /></div>
          <div><label className="label" htmlFor="area_unit">Unit</label><input id="area_unit" name="area_unit" defaultValue={v('area_unit') || 'sq ft'} className="input" /></div>
        </div>
        <div><label className="label" htmlFor="bedrooms">Bedrooms</label><input id="bedrooms" name="bedrooms" type="number" min="0" defaultValue={v('bedrooms')} className="input" /></div>
        <div><label className="label" htmlFor="bathrooms">Bathrooms</label><input id="bathrooms" name="bathrooms" type="number" min="0" defaultValue={v('bathrooms')} className="input" /></div>
        <div className="sm:col-span-2"><label className="label" htmlFor="description">Description</label><textarea id="description" name="description" rows={5} defaultValue={v('description')} className="input" /></div>

        <div className="sm:col-span-2"><label className="label" htmlFor="images">Add images (2–3 total, max {3 - (images?.length ?? 0)} more)</label><input id="images" name="images" type="file" accept="image/*" multiple className="input" /></div>
        <div className="sm:col-span-2"><label className="label" htmlFor="video">Video (optional, one)</label><input id="video" name="video" type="file" accept="video/*" className="input" />
          {p?.video_path && <label className="mt-2 flex items-center gap-2 text-sm"><input type="checkbox" name="remove_video" /> Remove current video</label>}</div>

        <fieldset className="grid gap-4 rounded-xl bg-amber-50 p-4 sm:col-span-2 sm:grid-cols-2">
          <legend className="px-1 text-sm font-semibold">Private (never shown on the website)</legend>
          <div><label className="label" htmlFor="expected_price">Expected price (₹)</label><input id="expected_price" name="expected_price" type="number" step="any" defaultValue={f('expected_price')} className="input" /></div>
          <div><label className="label" htmlFor="seller_name">Seller name</label><input id="seller_name" name="seller_name" defaultValue={f('seller_name')} className="input" /></div>
          <div><label className="label" htmlFor="seller_phone">Seller mobile</label><input id="seller_phone" name="seller_phone" defaultValue={f('seller_phone')} className="input" /></div>
          <div><label className="label" htmlFor="admin_notes">Notes</label><input id="admin_notes" name="admin_notes" defaultValue={f('admin_notes')} className="input" /></div>
        </fieldset>

        <div><label className="label" htmlFor="status">Status</label>
          <select id="status" name="status" defaultValue={v('status') || 'draft'} className="input"><option value="draft">Draft</option><option value="published">Published</option><option value="unpublished">Unpublished</option></select></div>
        <label className="flex items-center gap-2 self-end pb-2 text-sm font-medium"><input type="checkbox" name="is_featured" defaultChecked={!!p?.is_featured} /> Featured listing (paid promotion)</label>
        <div className="flex gap-3 sm:col-span-2"><button className="btn-primary" type="submit">Save property</button><a href="/admin/properties" className="btn-outline">Cancel</a></div>
      </form>
    </div>
  )
}
