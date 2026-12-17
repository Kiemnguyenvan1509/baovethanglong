import 'server-only'
import config from '@payload-config'
import { headers as nextHeaders } from 'next/headers'
import { redirect } from 'next/navigation'
import type { Payload } from 'payload'
import { getPayloadClient } from '@/lib/data'
import type { CollectionDef, FieldDef } from './schema'
import type { AnyDoc } from '@/lib/types'

export type AdminUser = { id: number | string; email: string; name?: string; roles: string[] }

export async function getAdminUser(): Promise<AdminUser | null> {
  try {
    const payload = await getPayloadClient()
    const { user } = await payload.auth({ headers: await nextHeaders() })
    if (!user) return null
    const u = user as AnyDoc
    return { id: u.id, email: u.email, name: u.name, roles: u.roles ?? [] }
  } catch {
    return null
  }
}

export async function requireUser(): Promise<{ user: AdminUser; payload: Payload; fullUser: AnyDoc }> {
  const payload = await getPayloadClient()
  const { user } = await payload.auth({ headers: await nextHeaders() })
  if (!user) redirect('/admin/login')
  const u = user as AnyDoc
  return { user: { id: u.id, email: u.email, name: u.name, roles: u.roles ?? [] }, payload, fullUser: u }
}

// ---------- đường dẫn chấm ----------
// eslint-disable-next-line @typescript-eslint/no-explicit-any -- giá trị tùy trường, nơi gọi tự ép kiểu
export const getPath = (obj: AnyDoc | undefined, path: string): any =>
  path.split('.').reduce<AnyDoc | undefined>((o, k) => (o == null ? undefined : o[k]), obj)

const setPath = (obj: AnyDoc, path: string, value: unknown) => {
  const keys = path.split('.')
  let cur = obj
  keys.slice(0, -1).forEach((k) => {
    if (cur[k] == null || typeof cur[k] !== 'object') cur[k] = {}
    cur = cur[k]
  })
  cur[keys[keys.length - 1]] = value
}

// ---------- ảnh ----------
export type MediaRef = { id: number | string; url: string; alt?: string; filename?: string }
export const mediaRef = (m: unknown): MediaRef | null => {
  if (!m || typeof m !== 'object') return null
  const d = m as AnyDoc
  return { id: d.id, url: d.sizes?.thumbnail?.url || d.sizes?.card?.url || d.url, alt: d.alt, filename: d.filename }
}
const idOf = (v: unknown) => (v && typeof v === 'object' ? (v as AnyDoc).id : v)

// ---------- nội dung soạn thảo (Lexical <-> HTML) ----------
async function lexicalToHtml(data: unknown): Promise<string> {
  if (!data || typeof data !== 'object' || !(data as AnyDoc).root) return ''
  const { convertLexicalToHTML } = await import('@payloadcms/richtext-lexical/html')
  try {
    const html = convertLexicalToHTML({ data: data as never })
    // Bỏ thẻ bọc ngoài do bộ chuyển đổi thêm vào
    return html.replace(/^<div class="payload-richtext">([\s\S]*)<\/div>$/, '$1')
  } catch {
    return ''
  }
}

let editorConfigPromise: Promise<unknown> | null = null
async function htmlToLexical(html: string) {
  const clean = (html || '').trim()
  if (!clean || clean === '<p><br></p>') return null
  const [{ convertHTMLToLexical, editorConfigFactory }, { JSDOM }] = await Promise.all([
    import('@payloadcms/richtext-lexical'),
    import('jsdom'),
  ])
  editorConfigPromise ??= editorConfigFactory.default({ config: await config })
  return convertHTMLToLexical({ editorConfig: (await editorConfigPromise) as never, html: clean, JSDOM: JSDOM as never })
}

// ---------- dữ liệu DB -> giá trị form ----------
export async function toFormValues(def: { fields: FieldDef[] }, doc: AnyDoc | null): Promise<AnyDoc> {
  const v: AnyDoc = {}
  for (const f of def.fields) {
    if (f.type === 'heading') continue
    if (f.type === 'seo') {
      v['meta.title'] = getPath(doc ?? {}, 'meta.title') ?? ''
      v['meta.description'] = getPath(doc ?? {}, 'meta.description') ?? ''
      continue
    }
    const raw = getPath(doc ?? {}, f.name)
    switch (f.type) {
      case 'switch':
        v[f.name] = Boolean(raw)
        break
      case 'image':
        v[f.name] = mediaRef(raw)
        break
      case 'file':
        v[f.name] = raw && typeof raw === 'object' ? { id: raw.id, url: raw.url, filename: raw.filename } : null
        break
      case 'gallery':
        v[f.name] = (raw ?? []).map(mediaRef).filter(Boolean)
        break
      case 'list':
        v[f.name] = (raw ?? []).map((r: AnyDoc) => r?.[f.itemKey] ?? '')
        break
      case 'repeater':
        v[f.name] = (raw ?? []).map((r: AnyDoc) => {
          const row: AnyDoc = {}
          for (const s of f.fields) row[s.name] = s.type === 'image' ? mediaRef(r?.[s.name]) : (r?.[s.name] ?? '')
          return row
        })
        break
      case 'richtext':
        v[f.name] = await lexicalToHtml(raw)
        break
      case 'relation':
        v[f.name] = f.many ? (raw ?? []).map(idOf) : (idOf(raw) ?? '')
        break
      case 'multiselect':
        v[f.name] = raw ?? []
        break
      case 'date':
        v[f.name] = raw ? String(raw).slice(0, 10) : ''
        break
      case 'password':
        v[f.name] = ''
        break
      default:
        v[f.name] = raw ?? ''
    }
  }
  return v
}

// ---------- giá trị form -> dữ liệu lưu DB ----------
export async function toDocData(def: { fields: FieldDef[] }, values: AnyDoc): Promise<AnyDoc> {
  const data: AnyDoc = {}
  const empty = (x: unknown) => x === '' || x === undefined || x === null
  for (const f of def.fields) {
    if (f.type === 'heading' || f.type === 'info' || f.type === 'file') continue
    if (f.type === 'seo') {
      setPath(data, 'meta.title', values['meta.title'] || null)
      setPath(data, 'meta.description', values['meta.description'] || null)
      continue
    }
    const val = values[f.name]
    switch (f.type) {
      case 'number':
        setPath(data, f.name, empty(val) ? null : Number(val))
        break
      case 'switch':
        setPath(data, f.name, Boolean(val))
        break
      case 'image':
        setPath(data, f.name, val ? idOf(val) : null)
        break
      case 'gallery':
        setPath(data, f.name, (val ?? []).map(idOf))
        break
      case 'list':
        setPath(
          data,
          f.name,
          (val ?? []).filter((s: string) => String(s).trim()).map((s: string) => ({ [f.itemKey]: String(s).trim() })),
        )
        break
      case 'repeater':
        setPath(
          data,
          f.name,
          (val ?? []).map((row: AnyDoc) => {
            const out: AnyDoc = {}
            for (const s of f.fields) out[s.name] = s.type === 'image' ? (row[s.name] ? idOf(row[s.name]) : null) : row[s.name]
            if (row.id) out.id = row.id
            return out
          }),
        )
        break
      case 'richtext':
        setPath(data, f.name, await htmlToLexical(val))
        break
      case 'relation':
        setPath(data, f.name, f.many ? (val ?? []).map((x: string) => (/^\d+$/.test(String(x)) ? Number(x) : x)) : empty(val) ? null : /^\d+$/.test(String(val)) ? Number(val) : val)
        break
      case 'date':
        setPath(data, f.name, empty(val) ? null : new Date(val).toISOString())
        break
      case 'password':
        if (val) setPath(data, f.name, val)
        break
      case 'select':
        setPath(data, f.name, empty(val) ? null : val)
        break
      default:
        setPath(data, f.name, empty(val) ? (f.type === 'text' && f.name === 'slug' ? undefined : null) : val)
    }
  }
  return data
}

export const friendlyError = (err: unknown): string => {
  const e = err as { status?: number; message?: string; data?: { errors?: { message: string; path?: string }[] } }
  if (e?.status === 403) return 'Bạn không có quyền thực hiện thao tác này.'
  const details = e?.data?.errors?.map((x) => x.message).filter(Boolean)
  if (details?.length) return details.join(' · ')
  if (e?.message?.includes('unique')) return 'Giá trị đã tồn tại (VD: đường dẫn bị trùng).'
  return e?.message || 'Có lỗi xảy ra, vui lòng thử lại.'
}

export const listCountFor = async (payload: Payload, def: CollectionDef, user: AnyDoc) => {
  try {
    return (await payload.count({ collection: def.slug as never, user, overrideAccess: false })).totalDocs
  } catch {
    return 0
  }
}
