import 'server-only'
import { notFound, redirect } from 'next/navigation'
import { canAccess, getCollection, type CollectionDef } from './schema'
import { requireUser, toFormValues } from './server'
import type { AnyDoc } from '@/lib/types'


/** Lấy định nghĩa mục + kiểm tra quyền, dùng cho các trang danh sách / form. */
export async function loadCollection(key: string) {
  const def = getCollection(key)
  if (!def) notFound()
  const ctx = await requireUser()
  if (!canAccess(ctx.user.roles, def)) redirect('/admin')
  return { def, ...ctx }
}

/** Danh sách lựa chọn cho các ô liên kết (dịch vụ, danh mục, vị trí tuyển dụng…). */
async function loadRelations(def: CollectionDef, payload: AnyDoc, user: AnyDoc) {
  const out: Record<string, { label: string; value: string }[]> = {}
  for (const f of def.fields) {
    if (f.type !== 'relation') continue
    try {
      const r = await payload.find({ collection: f.relationTo, limit: 200, depth: 0, user, overrideAccess: false, sort: f.titleField })
      out[f.name] = r.docs.map((d: AnyDoc) => ({ label: String(d[f.titleField] ?? d.id), value: String(d.id) }))
    } catch {
      out[f.name] = []
    }
  }
  return out
}

export async function formPropsFor(def: CollectionDef, doc: AnyDoc | null, payload: AnyDoc, user: AnyDoc) {
  const [initial, relations] = await Promise.all([toFormValues(def, doc), loadRelations(def, payload, user)])
  const path = doc && def.publicPath ? def.publicPath(doc) : null
  const base = def.publicPath ? def.publicPath({ slug: '' }) ?? '' : ''
  return { initial, relations, publicUrl: path, previewBase: base }
}
