import type { CollectionAfterChangeHook, CollectionAfterDeleteHook, GlobalAfterChangeHook } from 'payload'

/** Làm mới cache ISR của Next.js cho các đường dẫn liên quan khi nội dung đổi. */
const revalidatePaths =
  (getPaths: (doc: Record<string, unknown>) => string[]): CollectionAfterChangeHook =>
  async ({ doc, req }) => {
    if (req.context?.disableRevalidate) return doc
    try {
      const { revalidatePath } = await import('next/cache')
      for (const p of getPaths(doc)) revalidatePath(p)
    } catch {
      // chạy ngoài Next.js (vd: script seed) – bỏ qua
    }
    return doc
  }

export const revalidateLayout: GlobalAfterChangeHook = async ({ doc, req }) => {
  if (req.context?.disableRevalidate) return doc
  try {
    const { revalidatePath } = await import('next/cache')
    revalidatePath('/', 'layout')
  } catch {
    // bỏ qua
  }
  return doc
}

/** Làm mới website khi XÓA bản ghi (dùng chung đường dẫn với afterChange). */
const revalidatePathsOnDelete =
  (getPaths: (doc: Record<string, unknown>) => string[]): CollectionAfterDeleteHook =>
  async ({ doc, req }) => {
    if (req.context?.disableRevalidate) return doc
    try {
      const { revalidatePath } = await import('next/cache')
      for (const p of getPaths(doc)) revalidatePath(p)
    } catch {
      // bỏ qua khi chạy ngoài Next.js
    }
    return doc
  }

/** Trả về cặp hook afterChange + afterDelete. */
export const revalidateHooks = (getPaths: (doc: Record<string, unknown>) => string[]) => ({
  afterChange: [revalidatePaths(getPaths)],
  afterDelete: [revalidatePathsOnDelete(getPaths)],
})
