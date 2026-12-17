/**
 * Ghi nội dung SEO vào CMS:
 *  - Tab SEO (meta title/description/ảnh) cho 6 dịch vụ theo bộ từ khóa (src/content/seo.ts)
 *  - Tạo/cập nhật 8 landing page lĩnh vực (/linh-vuc/...) kèm ảnh thật đã nhập bằng import-photos.ts
 * Chạy: npx payload run scripts/apply-seo.ts   (chạy lại an toàn – cập nhật theo slug)
 */
import type { Payload } from 'payload'
import { getPayload } from 'payload'
import config from '@payload-config'
import { DEFAULT_INDUSTRIES, SERVICE_SEO } from '../src/content/seo'

const ctx = { disableRevalidate: true, skipNotify: true }

const mediaId = async (payload: Payload, name: string) => {
  const r = await payload.find({
    collection: 'media',
    where: { filename: { in: [`${name}.webp`, `${name}.jpg`] } },
    limit: 1,
    overrideAccess: true,
  })
  return r.docs[0]?.id
}

const serviceId = async (payload: Payload, slug: string) =>
  (await payload.find({ collection: 'services', where: { slug: { equals: slug } }, limit: 1, overrideAccess: true })).docs[0]?.id

// Ảnh cho từng lĩnh vực (tên file trong assets/photos – đã nhập vào Media)
const INDUSTRY_IMAGES: Record<string, { hero: string; gallery: string[] }> = {
  'bao-ve-nha-may': { hero: 'dv-co-dinh-kho-van', gallery: ['da-kho-van-khao-sat', 'da-kho-van-tuan-tra', 'dv-co-dinh-kho-xuong'] },
  'bao-ve-kho-bai': { hero: 'da-kho-van-doi-ngu', gallery: ['da-kho-van-toan-canh', 'da-kho-van-giao-ban', 'tin-tuan-tra-timemark'] },
  'bao-ve-chung-cu': { hero: 'dv-co-dinh-chung-cu', gallery: ['dv-co-dinh-chot-gac', 'nv-chao'] },
  'bao-ve-toa-nha-van-phong': { hero: 'nv-chao', gallery: ['dv-co-dinh-chung-cu', 'dv-co-dinh-chot-gac'] },
  'bao-ve-cong-trinh-xay-dung': { hero: 'da-kho-van-tuan-tra', gallery: ['da-kho-van-khao-sat', 'dv-co-dinh-chot-gac'] },
  'bao-ve-truong-hoc': { hero: 'dv-co-dinh-chot-gac', gallery: ['nv-chao'] },
  'bao-ve-benh-vien': { hero: 'dv-co-dinh-chot-gac', gallery: ['nv-chao', 'dv-co-dinh-chung-cu'] },
  'bao-ve-nha-hang-khach-san': { hero: 'dv-co-dinh-nha-hang', gallery: ['da-tttm-chot', 'dv-su-kien-doi-hinh'] },
}

const payload = await getPayload({ config })
payload.logger.info('🔎 Áp dụng SEO...')

for (const [slug, seo] of Object.entries(SERVICE_SEO)) {
  const r = await payload.find({ collection: 'services', where: { slug: { equals: slug } }, limit: 1, depth: 0, overrideAccess: true })
  const doc = r.docs[0] as { id: number | string; heroImage?: number | string } | undefined
  if (!doc) continue
  await payload.update({
    collection: 'services',
    id: doc.id,
    overrideAccess: true,
    context: ctx,
    data: { meta: { title: seo.title, description: seo.description, image: doc.heroImage } } as never,
  })
  payload.logger.info(`  ✓ SEO dịch vụ ${slug}`)
}

for (const [order, d] of DEFAULT_INDUSTRIES.entries()) {
  const imgs = INDUSTRY_IMAGES[d.slug]
  const hero = imgs ? await mediaId(payload, imgs.hero) : undefined
  const gallery = imgs ? (await Promise.all(imgs.gallery.map((g) => mediaId(payload, g)))).filter(Boolean) : []
  const related = (await Promise.all(d.relatedServices.map((s) => serviceId(payload, s)))).filter(Boolean)
  const data = {
    title: d.title,
    slug: d.slug,
    navLabel: d.navLabel,
    keyword: d.keyword,
    order,
    icon: d.icon,
    heroImage: hero,
    intro: d.intro,
    painPoints: d.painPoints.map((item) => ({ item })),
    solutions: d.solutions,
    checklist: d.checklist.map((item) => ({ item })),
    relatedServices: related,
    gallery,
    faq: d.faq,
    meta: { title: d.metaTitle, description: d.metaDescription, image: hero },
  }
  const exists = await payload.find({ collection: 'industries', where: { slug: { equals: d.slug } }, limit: 1, overrideAccess: true })
  if (exists.docs[0]) await payload.update({ collection: 'industries', id: exists.docs[0].id, data: data as never, overrideAccess: true, context: ctx })
  else await payload.create({ collection: 'industries', data: data as never, overrideAccess: true, context: ctx })
  payload.logger.info(`  ✓ lĩnh vực ${d.slug}`)
}

payload.logger.info('✅ Xong!')
process.exit(0)
