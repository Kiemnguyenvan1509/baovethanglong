import type { CollectionConfig } from 'payload'
import { anyone, isEditor } from '../access'
import { slugField } from '../fields/slug'
import { revalidateHooks } from '../hooks/revalidate'
import { PROJECT_CATEGORIES } from '../lib/constants'

export { PROJECT_CATEGORIES }

export const Projects: CollectionConfig = {
  slug: 'projects',
  labels: { singular: 'Dự án', plural: 'Dự án' },
  admin: {
    useAsTitle: 'title',
    // Nút 'Xem trước' mở trang trên website
    preview: (doc) => (doc?.slug ? `${process.env.NEXT_PUBLIC_SITE_URL || ''}/du-an/${doc.slug}` : null),
    defaultColumns: ['title', 'category', 'location', 'featured'],
    group: 'Nội dung',
  },
  defaultSort: '-year',
  access: { read: anyone, create: isEditor, update: isEditor, delete: isEditor },
  hooks: revalidateHooks((doc) => ['/', '/du-an', `/du-an/${doc.slug}`]),
  fields: [
    { name: 'title', label: 'Tên dự án', type: 'text', required: true },
    slugField(),
    {
      name: 'featured',
      label: 'Nổi bật (hiện ở trang chủ)',
      type: 'checkbox',
      defaultValue: false,
      admin: { position: 'sidebar' },
    },
    {
      name: 'category',
      label: 'Loại hình',
      type: 'select',
      options: PROJECT_CATEGORIES,
      required: true,
      admin: { position: 'sidebar' },
    },
    {
      type: 'row',
      fields: [
        { name: 'client', label: 'Khách hàng', type: 'text' },
        { name: 'location', label: 'Địa điểm', type: 'text' },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'guards', label: 'Số bảo vệ', type: 'number' },
        { name: 'schedule', label: 'Thời gian trực (vd: 24/7)', type: 'text' },
        { name: 'year', label: 'Năm', type: 'number' },
        { name: 'duration', label: 'Thời hạn (vd: 3 năm)', type: 'text' },
      ],
    },
    { name: 'services', label: 'Dịch vụ', type: 'relationship', relationTo: 'services', hasMany: true },
    { name: 'excerpt', label: 'Tóm tắt', type: 'textarea' },
    { name: 'coverImage', label: 'Ảnh bìa', type: 'upload', relationTo: 'media' },
    { name: 'challenge', label: 'Thách thức', type: 'textarea' },
    { name: 'solution', label: 'Giải pháp', type: 'textarea' },
    { name: 'result', label: 'Kết quả', type: 'textarea' },
    {
      name: 'metrics',
      label: 'Chỉ số kết quả',
      type: 'array',
      maxRows: 4,
      fields: [
        { name: 'value', label: 'Giá trị', type: 'text', required: true },
        { name: 'label', label: 'Mô tả', type: 'text', required: true },
      ],
    },
    { name: 'gallery', label: 'Thư viện ảnh', type: 'upload', relationTo: 'media', hasMany: true },
    {
      name: 'testimonial',
      label: 'Nhận xét của khách hàng',
      type: 'group',
      fields: [
        { name: 'quote', label: 'Nội dung', type: 'textarea' },
        { name: 'author', label: 'Người nhận xét', type: 'text' },
        { name: 'position', label: 'Chức danh', type: 'text' },
      ],
    },
  ],
}
