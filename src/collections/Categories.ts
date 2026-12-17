import type { CollectionConfig } from 'payload'
import { anyone, isEditor } from '../access'
import { revalidateHooks } from '../hooks/revalidate'
import { slugField } from '../fields/slug'

export const Categories: CollectionConfig = {
  slug: 'categories',
  labels: { singular: 'Danh mục', plural: 'Danh mục tin' },
  admin: { useAsTitle: 'title', group: 'Nội dung' },
  hooks: revalidateHooks(() => ['/tin-tuc']),
  access: { read: anyone, create: isEditor, update: isEditor, delete: isEditor },
  fields: [{ name: 'title', label: 'Tên danh mục', type: 'text', required: true }, slugField()],
}
