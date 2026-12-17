/**
 * Seed dữ liệu khởi tạo vào schema baovethanglong.
 * Chạy: npm run seed   (an toàn khi chạy lại – bỏ qua bản ghi đã tồn tại theo slug)
 */
import type { Payload } from 'payload'
import { getPayload } from 'payload'
import config from '@payload-config'
import {
  DEFAULT_CATEGORIES,
  DEFAULT_JOBS,
  DEFAULT_POSTS,
  DEFAULT_PROJECTS,
  DEFAULT_SERVICES,
  DEFAULT_TESTIMONIALS,
} from '../src/content/defaults'

const ctx = { disableRevalidate: true, skipNotify: true }

const lexical = (paragraphs: string[]) => ({
  root: {
    type: 'root',
    format: '',
    indent: 0,
    version: 1,
    direction: 'ltr' as const,
    children: paragraphs.map((text) => ({
      type: 'paragraph',
      format: '',
      indent: 0,
      version: 1,
      direction: 'ltr' as const,
      textFormat: 0,
      children: [{ type: 'text', text, format: 0, detail: 0, mode: 'normal', style: '', version: 1 }],
    })),
  },
})

// Payload không suy được kiểu data khi collection là biến – dữ liệu seed đã được kiểm ở src/content
// eslint-disable-next-line @typescript-eslint/no-explicit-any
async function upsert(payload: Payload, collection: any, slug: string, data: Record<string, unknown>) {
  const found = await payload.find({ collection, where: { slug: { equals: slug } }, limit: 1, overrideAccess: true })
  if (found.docs[0]) {
    payload.logger.info(`  • bỏ qua ${collection}/${slug} (đã có)`)
    return found.docs[0]
  }
  const doc = await payload.create({ collection, data: { slug, ...data }, overrideAccess: true, context: ctx })
  payload.logger.info(`  ✓ tạo ${collection}/${slug}`)
  return doc
}

const payload = await getPayload({ config })
payload.logger.info('🌱 Bắt đầu seed dữ liệu...')

const services: Record<string, number | string> = {}
for (const [i, s] of DEFAULT_SERVICES.entries()) {
  const doc = await upsert(payload, 'services', s.slug, {
    title: s.title,
    order: i,
    icon: s.icon,
    shortDescription: s.shortDescription,
    intro: s.intro,
    audiences: s.audiences.map((label) => ({ label })),
    scope: s.scope.map((item) => ({ item })),
    process: s.process,
    equipment: s.equipment.map((label) => ({ label })),
    standards: s.standards,
    pricingFactors: s.pricingFactors,
    faq: s.faq,
  })
  services[s.slug] = doc.id
}

const cats: Record<string, number | string> = {}
for (const c of DEFAULT_CATEGORIES) cats[c.slug] = (await upsert(payload, 'categories', c.slug, { title: c.title })).id

const serviceForCategory: Record<string, string> = {
  'nha-may': 'bao-ve-muc-tieu-co-dinh',
  'su-kien': 'bao-ve-su-kien',
  'khach-san': 'bao-ve-muc-tieu-co-dinh',
}
for (const p of DEFAULT_PROJECTS) {
  const { image: _img, slug, ...rest } = p
  await upsert(payload, 'projects', slug, {
    ...rest,
    featured: true,
    services: serviceForCategory[p.category] ? [services[serviceForCategory[p.category]]] : [],
  })
}

for (const [i, p] of DEFAULT_POSTS.entries()) {
  await upsert(payload, 'posts', p.slug, {
    title: p.title,
    excerpt: p.excerpt,
    category: cats[p.category],
    content: lexical(p.paragraphs),
    publishedAt: new Date(Date.now() - i * 4 * 86400000).toISOString(),
    _status: 'published',
  })
}

for (const j of DEFAULT_JOBS) {
  const { slug, responsibilities, requirements, benefits, ...rest } = j
  await upsert(payload, 'jobs', slug, {
    ...rest,
    status: 'open',
    responsibilities: responsibilities.map((item) => ({ item })),
    requirements: requirements.map((item) => ({ item })),
    benefits: benefits.map((item) => ({ item })),
  })
}

const { totalDocs } = await payload.count({ collection: 'testimonials', overrideAccess: true })
if (!totalDocs) {
  for (const t of DEFAULT_TESTIMONIALS) {
    // verified = false: dữ liệu mẫu, KHÔNG hiển thị cho đến khi thay bằng nhận xét thật và tick "Đã xác minh"
    await payload.create({ collection: 'testimonials', data: { ...t, rating: 5, verified: false }, overrideAccess: true, context: ctx })
  }
  payload.logger.info('  ✓ tạo 3 nhận xét mẫu (ẩn – chờ xác minh)')
}

// Đảm bảo global cài đặt có giá trị mặc định
await payload.updateGlobal({ slug: 'site-settings', data: {}, overrideAccess: true, context: ctx })

payload.logger.info('✅ Seed xong!')
process.exit(0)
