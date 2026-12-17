import type { Field, FieldHook } from 'payload'

const slugify = (input: string): string =>
  input
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/[\s-]+/g, '-')

const formatSlug =
  (fallback: string): FieldHook =>
  ({ value, data, originalDoc }) => {
    if (typeof value === 'string' && value.length > 0) return slugify(value)
    const source = data?.[fallback] ?? originalDoc?.[fallback]
    return typeof source === 'string' ? slugify(source) : value
  }

/** Trường slug tự sinh từ tiêu đề (bỏ dấu tiếng Việt). */
export const slugField = (fallback = 'title'): Field => ({
  name: 'slug',
  label: 'Đường dẫn (slug)',
  type: 'text',
  index: true,
  unique: true,
  admin: {
    position: 'sidebar',
    description: 'Để trống sẽ tự tạo từ tiêu đề. Chỉ dùng chữ thường không dấu và dấu gạch ngang.',
  },
  hooks: { beforeValidate: [formatSlug(fallback)] },
})
