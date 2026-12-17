import type { CollectionConfig } from 'payload'
import { isAdmin, isHR } from '../access'
import { notifyNewApplication } from '../lib/notify'

export const Applications: CollectionConfig = {
  slug: 'applications',
  labels: { singular: 'Hồ sơ ứng tuyển', plural: 'Hồ sơ ứng viên' },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'phone', 'job', 'area', 'status', 'createdAt'],
    listSearchableFields: ['name', 'phone'],
    group: 'Tuyển dụng',
  },
  defaultSort: '-createdAt',
  access: { create: isHR, read: isHR, update: isHR, delete: isAdmin },
  hooks: {
    afterChange: [
      ({ doc, operation, req }) => {
        if (operation === 'create' && !req.context?.skipNotify) {
          void notifyNewApplication(req.payload, doc).catch((err) =>
            req.payload.logger.error({ err }, 'Gửi thông báo hồ sơ thất bại'),
          )
        }
        return doc
      },
    ],
  },
  fields: [
    {
      name: 'status',
      label: 'Trạng thái',
      type: 'select',
      defaultValue: 'new',
      index: true,
      options: [
        { label: '🆕 Mới', value: 'new' },
        { label: '📞 Đã gọi', value: 'called' },
        { label: '🗓️ Hẹn phỏng vấn', value: 'interview' },
        { label: '✅ Nhận việc', value: 'hired' },
        { label: '❌ Không phù hợp', value: 'rejected' },
      ],
      admin: { position: 'sidebar' },
    },
    {
      name: 'job',
      label: 'Vị trí ứng tuyển',
      type: 'relationship',
      relationTo: 'jobs',
      admin: { description: 'Để trống nếu ứng viên đăng ký nhận việc chung.' },
    },
    {
      type: 'row',
      fields: [
        { name: 'name', label: 'Họ tên', type: 'text', required: true },
        { name: 'phone', label: 'Số điện thoại', type: 'text', required: true },
        { name: 'birthYear', label: 'Năm sinh', type: 'number' },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'area', label: 'Khu vực mong muốn', type: 'text' },
        { name: 'height', label: 'Chiều cao (cm)', type: 'number' },
        { name: 'weight', label: 'Cân nặng (kg)', type: 'number' },
      ],
    },
    { name: 'message', label: 'Lời nhắn', type: 'textarea' },
    { name: 'cv', label: 'File CV', type: 'upload', relationTo: 'cv-files' },
    { name: 'hrNotes', label: 'Ghi chú của HR', type: 'textarea' },
    {
      name: 'consent',
      label: 'Đồng ý chính sách bảo mật',
      type: 'checkbox',
      admin: { readOnly: true, position: 'sidebar' },
    },
  ],
}
