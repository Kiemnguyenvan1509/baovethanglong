import type { CollectionConfig } from 'payload'
import { isHR } from '../access'
import { slugField } from '../fields/slug'
import { revalidateHooks } from '../hooks/revalidate'
import { JOB_TYPES } from '../lib/constants'

export { JOB_TYPES }

export const Jobs: CollectionConfig = {
  slug: 'jobs',
  labels: { singular: 'Vị trí tuyển dụng', plural: 'Tuyển dụng' },
  admin: {
    useAsTitle: 'title',
    // Nút 'Xem trước' mở trang trên website
    preview: (doc) => (doc?.slug ? `${process.env.NEXT_PUBLIC_SITE_URL || ''}/tuyen-dung/${doc.slug}` : null),
    defaultColumns: ['title', 'location', 'type', 'status', 'deadline'],
    group: 'Tuyển dụng',
  },
  defaultSort: '-createdAt',
  access: {
    read: ({ req }) => (req.user ? true : { status: { equals: 'open' } }),
    create: isHR,
    update: isHR,
    delete: isHR,
  },
  hooks: revalidateHooks((doc) => ['/tuyen-dung', `/tuyen-dung/${doc.slug}`]),
  fields: [
    { name: 'title', label: 'Tên vị trí', type: 'text', required: true },
    slugField(),
    {
      name: 'status',
      label: 'Trạng thái',
      type: 'select',
      defaultValue: 'open',
      options: [
        { label: 'Đang tuyển', value: 'open' },
        { label: 'Đã đóng', value: 'closed' },
      ],
      admin: { position: 'sidebar' },
    },
    {
      name: 'type',
      label: 'Loại hình',
      type: 'select',
      options: JOB_TYPES,
      defaultValue: 'chinh-thuc',
      required: true,
      admin: { position: 'sidebar' },
    },
    { name: 'deadline', label: 'Hạn nộp', type: 'date', admin: { position: 'sidebar' } },
    {
      type: 'row',
      fields: [
        { name: 'location', label: 'Khu vực làm việc', type: 'text', required: true },
        { name: 'quantity', label: 'Số lượng', type: 'number' },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'salaryMin', label: 'Lương từ (triệu)', type: 'number' },
        { name: 'salaryMax', label: 'Lương đến (triệu)', type: 'number' },
        { name: 'salaryText', label: 'Hoặc ghi chú lương', type: 'text' },
      ],
    },
    { name: 'summary', label: 'Mô tả ngắn', type: 'textarea' },
    {
      name: 'responsibilities',
      label: 'Mô tả công việc',
      type: 'array',
      fields: [{ name: 'item', label: 'Nội dung', type: 'text', required: true }],
    },
    {
      name: 'requirements',
      label: 'Yêu cầu',
      type: 'array',
      fields: [{ name: 'item', label: 'Nội dung', type: 'text', required: true }],
    },
    {
      name: 'benefits',
      label: 'Quyền lợi',
      type: 'array',
      fields: [{ name: 'item', label: 'Nội dung', type: 'text', required: true }],
    },
  ],
}
