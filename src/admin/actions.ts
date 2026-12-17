'use server'

import { revalidatePath } from 'next/cache'
import { SETTINGS_FIELDS } from './settings-schema'
import { canAccess, getCollection } from './schema'
import { friendlyError, mediaRef, requireUser, toDocData, type MediaRef } from './server'
import type { AnyDoc } from '@/lib/types'

type Result<T = object> = ({ ok: true } & T) | { ok: false; error: string }

const MAX_IMG = 10 * 1024 * 1024
// Khớp với mimeTypes của collection Media (ảnh + PDF cho giấy phép)
const IMG_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/avif', 'application/pdf']

// ---------- Nội dung (thêm / sửa / xóa) ----------
export async function saveDocAction(key: string, id: string | null, values: AnyDoc): Promise<Result<{ id: string | number }>> {
  const def = getCollection(key)
  if (!def) return { ok: false, error: 'Không tìm thấy mục.' }
  const { payload, fullUser, user } = await requireUser()
  if (!canAccess(user.roles, def)) return { ok: false, error: 'Bạn không có quyền với mục này.' }
  try {
    const data = await toDocData(def, values)
    const draft = def.drafts ? data._status === 'draft' : undefined
    const doc = id
      ? await payload.update({ collection: def.slug as never, id, data: data as never, user: fullUser, overrideAccess: false, draft })
      : await payload.create({ collection: def.slug as never, data: data as never, user: fullUser, overrideAccess: false, draft })
    revalidatePath(`/admin/${key}`)
    return { ok: true, id: (doc as AnyDoc).id }
  } catch (err) {
    return { ok: false, error: friendlyError(err) }
  }
}

export async function deleteDocsAction(key: string, ids: (string | number)[]): Promise<Result<{ deleted: number }>> {
  const def = getCollection(key)
  if (!def) return { ok: false, error: 'Không tìm thấy mục.' }
  const { payload, fullUser, user } = await requireUser()
  if (!canAccess(user.roles, def)) return { ok: false, error: 'Bạn không có quyền với mục này.' }
  if (def.slug === 'users' && ids.map(String).includes(String(user.id))) return { ok: false, error: 'Không thể tự xóa tài khoản đang đăng nhập.' }
  try {
    let deleted = 0
    for (const id of ids) {
      await payload.delete({ collection: def.slug as never, id, user: fullUser, overrideAccess: false })
      deleted++
    }
    revalidatePath(`/admin/${key}`)
    return { ok: true, deleted }
  } catch (err) {
    return { ok: false, error: friendlyError(err) }
  }
}

// ---------- Ảnh ----------
const checkFile = (file: unknown): string | null => {
  if (!(file instanceof File) || file.size === 0) return 'Chưa chọn file.'
  if (file.size > MAX_IMG) return `“${file.name}” lớn hơn 10MB.`
  if (!IMG_TYPES.includes(file.type)) return `“${file.name}” không phải ảnh (JPG, PNG, WebP, GIF, AVIF) hoặc PDF.`
  return null
}

export async function uploadMediaAction(fd: FormData): Promise<Result<{ media: MediaRef }>> {
  const { payload, fullUser } = await requireUser()
  const file = fd.get('file')
  const bad = checkFile(file)
  if (bad) return { ok: false, error: bad }
  const f = file as File
  const alt = String(fd.get('alt') || '').trim() || f.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ')
  try {
    const doc = await payload.create({
      collection: 'media',
      data: { alt },
      file: { data: Buffer.from(await f.arrayBuffer()), mimetype: f.type, name: f.name, size: f.size },
      user: fullUser,
      overrideAccess: false,
    })
    revalidatePath('/admin/thu-vien-anh')
    return { ok: true, media: mediaRef(doc)! }
  } catch (err) {
    return { ok: false, error: friendlyError(err) }
  }
}

export type MediaItem = MediaRef & { caption?: string; width?: number; height?: number; filesize?: number; full?: string; updatedAt?: string }

export async function listMediaAction(q = '', page = 1): Promise<Result<{ items: MediaItem[]; totalPages: number; total: number }>> {
  const { payload, fullUser } = await requireUser()
  try {
    const r = await payload.find({
      collection: 'media',
      where: q ? { or: [{ alt: { like: q } }, { filename: { like: q } }] } : undefined,
      sort: '-createdAt',
      limit: 48,
      page,
      user: fullUser,
      overrideAccess: false,
    })
    return {
      ok: true,
      total: r.totalDocs,
      totalPages: r.totalPages,
      items: r.docs.map((d: AnyDoc) => ({
        ...mediaRef(d)!,
        caption: d.caption,
        width: d.width,
        height: d.height,
        filesize: d.filesize,
        full: d.url,
        updatedAt: d.updatedAt,
      })),
    }
  } catch (err) {
    return { ok: false, error: friendlyError(err) }
  }
}

export async function updateMediaAction(id: string | number, fd: FormData): Promise<Result<{ media: MediaRef }>> {
  const { payload, fullUser } = await requireUser()
  const alt = String(fd.get('alt') || '').trim()
  if (!alt) return { ok: false, error: 'Vui lòng nhập mô tả ảnh.' }
  const file = fd.get('file')
  const hasFile = file instanceof File && file.size > 0
  if (hasFile) {
    const bad = checkFile(file)
    if (bad) return { ok: false, error: bad }
  }
  try {
    const f = file as File
    const doc = await payload.update({
      collection: 'media',
      id,
      data: { alt, caption: String(fd.get('caption') || '') },
      ...(hasFile ? { file: { data: Buffer.from(await f.arrayBuffer()), mimetype: f.type, name: f.name, size: f.size } } : {}),
      user: fullUser,
      overrideAccess: false,
    })
    revalidatePath('/admin/thu-vien-anh')
    return { ok: true, media: mediaRef(doc)! }
  } catch (err) {
    return { ok: false, error: friendlyError(err) }
  }
}

export async function deleteMediaAction(ids: (string | number)[]): Promise<Result<{ deleted: number }>> {
  const { payload, fullUser } = await requireUser()
  try {
    for (const id of ids) await payload.delete({ collection: 'media', id, user: fullUser, overrideAccess: false })
    revalidatePath('/admin/thu-vien-anh')
    return { ok: true, deleted: ids.length }
  } catch (err) {
    return { ok: false, error: friendlyError(err) }
  }
}

// ---------- Thông tin công ty ----------
export async function saveSettingsAction(values: AnyDoc): Promise<Result> {
  const { payload, fullUser } = await requireUser()
  try {
    const data = await toDocData({ fields: SETTINGS_FIELDS.flatMap((t) => t.fields) }, values)
    await payload.updateGlobal({ slug: 'site-settings', data: data as never, user: fullUser, overrideAccess: false })
    revalidatePath('/', 'layout')
    return { ok: true }
  } catch (err) {
    return { ok: false, error: friendlyError(err) }
  }
}

// ---------- Tài khoản của tôi ----------
export async function saveAccountAction(fd: FormData): Promise<Result> {
  const { payload, fullUser, user } = await requireUser()
  const name = String(fd.get('name') || '').trim()
  const password = String(fd.get('password') || '')
  const confirm = String(fd.get('confirm') || '')
  if (password && password.length < 8) return { ok: false, error: 'Mật khẩu mới cần tối thiểu 8 ký tự.' }
  if (password !== confirm) return { ok: false, error: 'Hai lần nhập mật khẩu không khớp.' }
  try {
    await payload.update({
      collection: 'users',
      id: user.id,
      data: { name, ...(password ? { password } : {}) } as never,
      user: fullUser,
      overrideAccess: false,
    })
    return { ok: true }
  } catch (err) {
    return { ok: false, error: friendlyError(err) }
  }
}
