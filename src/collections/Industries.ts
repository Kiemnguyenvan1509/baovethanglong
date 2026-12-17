import type { CollectionConfig } from 'payload'
import { anyone, isEditor } from '../access'
import { slugField } from '../fields/slug'
import { revalidateHooks } from '../hooks/revalidate'
import { SERVICE_ICONS } from './Services'

/** Landing page theo lĩnh vực (/linh-vuc/[slug]) – trang đích SEO & Google Ads. */
export const Industries: CollectionConfig = {
  slug: 'industries',
  labels: { singular: 'Lĩnh vực', plural: 'Lĩnh vực (landing page)' },
  admin: {
    useAsTitle: 'title',
    // Nút 'Xem trước' mở trang trên website
    preview: (doc) => (doc?.slug ? `${process.env.NEXT_PUBLIC_SITE_URL || ''}/linh-vuc/${doc.slug}` : null),
    defaultColumns: ['title', 'keyword', 'slug', 'order'],
    group: 'Nội dung',
    description: 'Mỗi lĩnh vực là một trang đích cho 1 nhóm từ khóa / nhóm quảng cáo. Đặt từ khóa chính trong tiêu đề, đoạn mở đầu và tab SEO.',
  },
  defaultSort: 'order',
  access: { read: anyone, create: isEditor, update: isEditor, delete: isEditor },
  hooks: revalidateHooks((doc) => ['/linh-vuc', `/linh-vuc/${doc.slug}`, '/dich-vu']),
  fields: [
    { name: 'title', label: 'Tiêu đề trang (H1 – chứa từ khóa chính)', type: 'text', required: true },
    slugField(),
    { name: 'navLabel', label: 'Tên ngắn (menu, thẻ)', type: 'text', required: true },
    {
      name: 'keyword',
      label: 'Từ khóa chính',
      type: 'text',
      admin: { position: 'sidebar', description: 'VD: bảo vệ nhà máy' },
    },
    { name: 'order', label: 'Thứ tự', type: 'number', defaultValue: 0, admin: { position: 'sidebar' } },
    { name: 'icon', label: 'Biểu tượng', type: 'select', options: SERVICE_ICONS, defaultValue: 'shield-check', admin: { position: 'sidebar' } },
    { name: 'heroImage', label: 'Ảnh đầu trang', type: 'upload', relationTo: 'media' },
    { name: 'intro', label: 'Đoạn mở đầu', type: 'textarea', required: true },
    {
      name: 'painPoints',
      label: 'Vấn đề khách hàng thường gặp',
      type: 'array',
      fields: [{ name: 'item', label: 'Nội dung', type: 'text', required: true }],
    },
    {
      name: 'solutions',
      label: 'Giải pháp',
      type: 'array',
      fields: [
        { name: 'title', label: 'Tiêu đề', type: 'text', required: true },
        { name: 'description', label: 'Mô tả', type: 'textarea' },
      ],
    },
    { name: 'checklist', label: 'Cam kết', type: 'array', fields: [{ name: 'item', label: 'Nội dung', type: 'text', required: true }] },
    { name: 'relatedServices', label: 'Dịch vụ liên quan', type: 'relationship', relationTo: 'services', hasMany: true },
    { name: 'gallery', label: 'Ảnh thực tế', type: 'upload', relationTo: 'media', hasMany: true },
    {
      name: 'faq',
      label: 'Câu hỏi thường gặp',
      type: 'array',
      fields: [
        { name: 'question', label: 'Câu hỏi', type: 'text', required: true },
        { name: 'answer', label: 'Trả lời', type: 'textarea', required: true },
      ],
    },
    { name: 'content', label: 'Nội dung bổ sung (bài viết dài cho SEO)', type: 'richText' },
  ],
}
