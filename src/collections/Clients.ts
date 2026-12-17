import type { CollectionConfig } from 'payload'
import { isEditor, visibleOrLoggedIn } from '../access'
import { revalidateHooks } from '../hooks/revalidate'

export const Clients: CollectionConfig = {
  slug: 'clients',
  labels: { singular: 'Khách hàng', plural: 'Logo khách hàng' },
  admin: { useAsTitle: 'name', defaultColumns: ['name', 'visible', 'order'], group: 'Nội dung' },
  defaultSort: 'order',
  hooks: revalidateHooks(() => ['/']),
  access: { read: visibleOrLoggedIn('visible'), create: isEditor, update: isEditor, delete: isEditor },
  fields: [
    { name: 'name', label: 'Tên khách hàng', type: 'text', required: true },
    { name: 'logo', label: 'Logo', type: 'upload', relationTo: 'media' },
    { name: 'website', label: 'Website', type: 'text' },
    { name: 'order', label: 'Thứ tự', type: 'number', defaultValue: 0 },
    {
      name: 'visible',
      label: 'Khách hàng đã đồng ý công bố',
      type: 'checkbox',
      defaultValue: false,
      admin: { description: 'Chỉ hiển thị trên website khi đã được khách hàng cho phép.' },
    },
  ],
}
