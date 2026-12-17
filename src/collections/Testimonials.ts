import type { CollectionConfig } from 'payload'
import { isEditor, visibleOrLoggedIn } from '../access'
import { revalidateHooks } from '../hooks/revalidate'

export const Testimonials: CollectionConfig = {
  slug: 'testimonials',
  labels: { singular: 'Nhận xét', plural: 'Nhận xét khách hàng' },
  admin: { useAsTitle: 'name', defaultColumns: ['name', 'company', 'verified'], group: 'Nội dung' },
  hooks: revalidateHooks(() => ['/']),
  access: { read: visibleOrLoggedIn('verified'), create: isEditor, update: isEditor, delete: isEditor },
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'name', label: 'Họ tên', type: 'text', required: true },
        { name: 'position', label: 'Chức danh', type: 'text' },
        { name: 'company', label: 'Công ty', type: 'text' },
      ],
    },
    { name: 'content', label: 'Nội dung nhận xét', type: 'textarea', required: true },
    { name: 'avatar', label: 'Ảnh đại diện', type: 'upload', relationTo: 'media' },
    { name: 'rating', label: 'Số sao', type: 'number', min: 1, max: 5, defaultValue: 5 },
    {
      name: 'verified',
      label: 'Đã xác minh – cho phép hiển thị',
      type: 'checkbox',
      defaultValue: false,
    },
  ],
}
