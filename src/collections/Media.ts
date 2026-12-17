import path from 'path'
import type { CollectionConfig } from 'payload'
import { anyone, isEditor } from '../access'

const refreshSite = async ({ req, doc }: { req: { context?: Record<string, unknown> }; doc: unknown }) => {
  if (req.context?.disableRevalidate) return doc
  try {
    const { revalidatePath } = await import('next/cache')
    revalidatePath('/', 'layout')
  } catch {
    // chạy ngoài Next.js
  }
  return doc
}

export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: 'Ảnh / tệp', plural: 'Thư viện media' },
  admin: {
    group: 'Nội dung',
    description:
      'Ảnh nên rộng ≥ 1200px, định dạng JPG/PNG/WebP, dưới 10MB. Hệ thống tự tạo bản nhỏ và nén ảnh. Luôn điền “Mô tả ảnh” – giúp SEO.',
    defaultColumns: ['filename', 'alt', 'updatedAt'],
  },
  hooks: { afterChange: [refreshSite], afterDelete: [refreshSite] },
  access: { read: anyone, create: isEditor, update: isEditor, delete: isEditor },
  fields: [
    {
      name: 'alt',
      label: 'Mô tả ảnh (alt)',
      type: 'text',
      required: true,
      admin: { description: 'Mô tả ngắn nội dung ảnh, phục vụ SEO và người khiếm thị.' },
    },
    { name: 'caption', label: 'Chú thích', type: 'text' },
  ],
  upload: {
    staticDir: path.resolve(process.cwd(), 'media'),
    mimeTypes: ['image/*', 'application/pdf'],
    focalPoint: true,
    formatOptions: { format: 'webp', options: { quality: 82 } },
    imageSizes: [
      { name: 'thumbnail', width: 400, height: 300, position: 'centre' },
      { name: 'card', width: 768, height: 512, position: 'centre' },
      { name: 'hero', width: 1920, withoutEnlargement: true },
    ],
  },
}
