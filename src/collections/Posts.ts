import type { CollectionConfig } from 'payload'
import { isEditor, publishedOrLoggedIn } from '../access'
import { slugField } from '../fields/slug'
import { revalidateHooks } from '../hooks/revalidate'

const postRevalidate = revalidateHooks((doc) => ['/', '/tin-tuc', `/tin-tuc/${doc.slug}`])

const countWords = (node: unknown): number => {
  if (!node || typeof node !== 'object') return 0
  const n = node as { text?: string; children?: unknown[]; root?: unknown }
  let total = typeof n.text === 'string' ? n.text.split(/\s+/).filter(Boolean).length : 0
  if (n.root) total += countWords(n.root)
  if (Array.isArray(n.children)) for (const c of n.children) total += countWords(c)
  return total
}

export const Posts: CollectionConfig = {
  slug: 'posts',
  labels: { singular: 'Bài viết', plural: 'Tin tức' },
  admin: {
    useAsTitle: 'title',
    // Nút 'Xem trước' mở trang trên website
    preview: (doc) => (doc?.slug ? `${process.env.NEXT_PUBLIC_SITE_URL || ''}/tin-tuc/${doc.slug}` : null),
    defaultColumns: ['title', 'category', 'publishedAt', '_status'],
    group: 'Nội dung',
  },
  defaultSort: '-publishedAt',
  versions: { drafts: { schedulePublish: true }, maxPerDoc: 20 },
  access: {
    read: publishedOrLoggedIn,
    create: isEditor,
    update: isEditor,
    delete: isEditor,
  },
  hooks: {
    beforeChange: [
      ({ data }) => {
        const words = countWords(data.content)
        data.readingTime = Math.max(1, Math.round(words / 220))
        if (data._status === 'published' && !data.publishedAt) data.publishedAt = new Date().toISOString()
        return data
      },
    ],
    ...postRevalidate,
  },
  fields: [
    { name: 'title', label: 'Tiêu đề', type: 'text', required: true },
    slugField(),
    {
      name: 'publishedAt',
      label: 'Ngày đăng',
      type: 'date',
      admin: { position: 'sidebar', date: { pickerAppearance: 'dayAndTime' } },
    },
    {
      name: 'category',
      label: 'Danh mục',
      type: 'relationship',
      relationTo: 'categories',
      admin: { position: 'sidebar' },
    },
    {
      name: 'author',
      label: 'Tác giả',
      type: 'relationship',
      relationTo: 'users',
      admin: { position: 'sidebar' },
      defaultValue: ({ user }) => user?.id,
    },
    {
      name: 'tags',
      label: 'Thẻ (tags)',
      type: 'text',
      hasMany: true,
      admin: { position: 'sidebar' },
    },
    {
      name: 'readingTime',
      label: 'Thời gian đọc (phút)',
      type: 'number',
      admin: { position: 'sidebar', readOnly: true },
    },
    { name: 'excerpt', label: 'Tóm tắt', type: 'textarea', maxLength: 300 },
    { name: 'coverImage', label: 'Ảnh bìa', type: 'upload', relationTo: 'media' },
    { name: 'content', label: 'Nội dung', type: 'richText', required: true },
  ],
}
