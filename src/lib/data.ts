import 'server-only'
import config from '@payload-config'
import { getPayload, type Payload } from 'payload'
import { cache } from 'react'
import {
  DEFAULT_CATEGORIES,
  DEFAULT_JOBS,
  DEFAULT_POSTS,
  DEFAULT_PROJECTS,
  DEFAULT_SERVICES,
  DEFAULT_STATS,
  DEFAULT_TESTIMONIALS,
} from '@/content/defaults'
import { DEFAULT_INDUSTRIES } from '@/content/seo'
import { IMG } from './images'
import type { AnyDoc } from './types'


// ---------- View models ----------
export type ServiceVM = {
  slug: string
  title: string
  icon: string
  shortDescription: string
  image: string
  intro?: string
  audiences: string[]
  scope: string[]
  process: { title: string; description?: string }[]
  equipment: string[]
  standards: { value: string; label: string }[]
  pricingFactors: { title: string; description?: string }[]
  faq: { question: string; answer: string }[]
  gallery: { url: string; alt: string }[]
  content?: unknown
  meta?: { title?: string; description?: string; image?: string }
}

export type ProjectVM = {
  slug: string
  title: string
  category: string
  client?: string
  location?: string
  guards?: number
  schedule?: string
  year?: number
  duration?: string
  excerpt?: string
  image: string
  challenge?: string
  solution?: string
  result?: string
  metrics: { value: string; label: string }[]
  gallery: { url: string; alt: string }[]
  services: { slug: string; title: string }[]
  testimonial?: { quote?: string; author?: string; position?: string }
  meta?: { title?: string; description?: string; image?: string }
}

export type PostVM = {
  slug: string
  title: string
  excerpt?: string
  image: string
  category?: { slug: string; title: string }
  publishedAt?: string
  readingTime?: number
  tags: string[]
  author?: string
  content?: unknown
  paragraphs?: string[]
  meta?: { title?: string; description?: string; image?: string }
}

export type JobVM = {
  slug: string
  title: string
  location: string
  type: string
  quantity?: number
  salary: string
  deadline?: string
  summary?: string
  responsibilities: string[]
  requirements: string[]
  benefits: string[]
  id?: number | string
  meta?: { title?: string; description?: string; image?: string }
}

export type TestimonialVM = { name: string; position?: string; company?: string; content: string; avatar?: string; rating: number }
export type ClientVM = { name: string; logo?: string; website?: string }

export type SettingsVM = {
  legalName: string
  brandName: string
  tagline: string
  taxCode?: string
  licenseNumber: string
  address: string
  mapEmbedUrl?: string
  latitude?: number
  longitude?: number
  workingHours: string
  hotlines: string[]
  email: string
  zaloPhone: string
  facebookUrl: string
  profilePdf?: string
  stats: { value: string; label: string }[]
  responseTime: string
  licenses: { title: string; description?: string; image?: string }[]
}

// ---------- helpers ----------
let payloadPromise: Promise<Payload> | null = null
export const getPayloadClient = () => {
  payloadPromise ??= getPayload({ config })
  return payloadPromise
}

const hasDb = () => Boolean(process.env.DATABASE_URL) && !process.env.DATABASE_URL!.includes('YOUR_PASSWORD')

async function safe<T>(fn: (p: Payload) => Promise<T>, fallback: T): Promise<T> {
  if (!hasDb()) return fallback
  try {
    return await fn(await getPayloadClient())
  } catch (err) {
    console.error('[data] Lỗi truy vấn CMS, dùng dữ liệu mặc định:', (err as Error).message)
    return fallback
  }
}

const mediaUrl = (m: unknown, size?: 'card' | 'hero' | 'thumbnail'): string | undefined => {
  if (!m || typeof m !== 'object') return undefined
  const doc = m as AnyDoc
  return (size && doc.sizes?.[size]?.url) || doc.url || undefined
}

const list = (arr: AnyDoc[] | undefined | null, key: string): string[] =>
  (arr ?? []).map((r) => r?.[key]).filter(Boolean)

const metaOf = (doc: AnyDoc) =>
  doc.meta
    ? { title: doc.meta.title, description: doc.meta.description, image: mediaUrl(doc.meta.image, 'hero') }
    : undefined

const formatSalary = (j: AnyDoc): string => {
  if (j.salaryText) return j.salaryText
  const fmt = (n: number) => n.toLocaleString('vi-VN')
  if (j.salaryMin && j.salaryMax) return `${fmt(j.salaryMin)} – ${fmt(j.salaryMax)} triệu/tháng`
  if (j.salaryMin) return `Từ ${fmt(j.salaryMin)} triệu/tháng`
  return 'Thỏa thuận'
}

// ---------- defaults → VM ----------
const defaultServiceVMs: ServiceVM[] = DEFAULT_SERVICES.map((s) => ({
  ...s,
  image: IMG[s.image],
  gallery: [],
}))

const defaultProjectVMs: ProjectVM[] = DEFAULT_PROJECTS.map((p) => ({
  ...p,
  image: IMG[p.image],
  gallery: [
    { url: IMG.nightPatrol, alt: 'Ca trực đêm giám sát vành đai' },
    { url: IMG.teamBriefing, alt: 'Giao ban đội ngũ trước giờ đổi ca' },
  ],
  services: [],
}))

const defaultPostVMs: PostVM[] = DEFAULT_POSTS.map((p, i) => ({
  slug: p.slug,
  title: p.title,
  excerpt: p.excerpt,
  image: IMG[p.image],
  category: DEFAULT_CATEGORIES.find((c) => c.slug === p.category),
  publishedAt: new Date(Date.UTC(2026, 11, 10 - i * 4)).toISOString(),
  readingTime: 3,
  tags: [],
  paragraphs: p.paragraphs,
}))

const defaultJobVMs: JobVM[] = DEFAULT_JOBS.map((j) => ({
  ...j,
  salary: formatSalary(j),
}))

const defaultSettings: SettingsVM = {
  legalName: 'Công ty Cổ phần Giải pháp Công nghệ Bảo vệ Thăng Long',
  taxCode: '0319183823',
  brandName: 'Bảo Vệ Thăng Long',
  tagline: 'An toàn của bạn – Danh dự của chúng tôi',
  licenseNumber: '109/GCN-C01',
  address: '160/7/10 Đường số 4, P. An Hội Đông, TP.HCM',
  workingHours: 'Phục vụ 24/7, kể cả ngày lễ',
  hotlines: ['0981165566', '0968220009'],
  email: 'thanglong.gpcn.bca@gmail.com',
  zaloPhone: '0981165566',
  facebookUrl: 'https://www.facebook.com/profile.php?id=61577628980749',
  stats: DEFAULT_STATS,
  responseTime: '30 phút',
  licenses: [
    { title: 'Giấy chứng nhận ANTT', description: 'Số 109/GCN-C01 – Công an TP.HCM' },
    { title: 'Đăng ký kinh doanh', description: 'Giấy chứng nhận ĐKDN' },
    { title: 'Bảo hiểm trách nhiệm', description: 'Bảo hiểm trách nhiệm nghề nghiệp' },
    { title: 'ISO 9001', description: 'Hệ thống quản lý chất lượng' },
  ],
}

// ---------- mappers ----------
const toServiceVM = (d: AnyDoc): ServiceVM => {
  const fb = defaultServiceVMs.find((s) => s.slug === d.slug)
  return {
    slug: d.slug,
    title: d.title,
    icon: d.icon || fb?.icon || 'shield-check',
    shortDescription: d.shortDescription,
    image: mediaUrl(d.heroImage, 'card') || fb?.image || IMG.fixedSite,
    intro: d.intro,
    audiences: list(d.audiences, 'label'),
    scope: list(d.scope, 'item'),
    process: (d.process ?? []).map((p: AnyDoc) => ({ title: p.title, description: p.description })),
    equipment: list(d.equipment, 'label'),
    standards: (d.standards ?? []).map((p: AnyDoc) => ({ value: p.value, label: p.label })),
    pricingFactors: (d.pricingFactors ?? []).map((p: AnyDoc) => ({ title: p.title, description: p.description })),
    faq: (d.faq ?? []).map((p: AnyDoc) => ({ question: p.question, answer: p.answer })),
    gallery: (d.gallery ?? [])
      .filter((g: unknown) => typeof g === 'object')
      .map((g: AnyDoc) => ({ url: mediaUrl(g, 'card')!, alt: g.alt })),
    content: d.content,
    meta: metaOf(d),
  }
}

const toProjectVM = (d: AnyDoc): ProjectVM => {
  const fb = defaultProjectVMs.find((s) => s.slug === d.slug)
  return {
    slug: d.slug,
    title: d.title,
    category: d.category,
    client: d.client,
    location: d.location,
    guards: d.guards,
    schedule: d.schedule,
    year: d.year,
    duration: d.duration,
    excerpt: d.excerpt,
    image: mediaUrl(d.coverImage, 'card') || fb?.image || IMG.factory,
    challenge: d.challenge,
    solution: d.solution,
    result: d.result,
    metrics: (d.metrics ?? []).map((m: AnyDoc) => ({ value: m.value, label: m.label })),
    gallery: (d.gallery ?? [])
      .filter((g: unknown) => typeof g === 'object')
      .map((g: AnyDoc) => ({ url: mediaUrl(g, 'card')!, alt: g.alt })),
    services: (d.services ?? [])
      .filter((s: unknown) => typeof s === 'object')
      .map((s: AnyDoc) => ({ slug: s.slug, title: s.title })),
    testimonial: d.testimonial?.quote ? d.testimonial : undefined,
    meta: metaOf(d),
  }
}

const toPostVM = (d: AnyDoc): PostVM => {
  const fb = defaultPostVMs.find((s) => s.slug === d.slug)
  return {
    slug: d.slug,
    title: d.title,
    excerpt: d.excerpt,
    image: mediaUrl(d.coverImage, 'card') || fb?.image || IMG.building,
    category: typeof d.category === 'object' && d.category ? { slug: d.category.slug, title: d.category.title } : undefined,
    publishedAt: d.publishedAt,
    readingTime: d.readingTime,
    tags: d.tags ?? [],
    author: typeof d.author === 'object' ? d.author?.name : undefined,
    content: d.content,
    meta: metaOf(d),
  }
}

const toJobVM = (d: AnyDoc): JobVM => ({
  id: d.id,
  slug: d.slug,
  title: d.title,
  location: d.location,
  type: d.type,
  quantity: d.quantity,
  salary: formatSalary(d),
  deadline: d.deadline,
  summary: d.summary,
  responsibilities: list(d.responsibilities, 'item'),
  requirements: list(d.requirements, 'item'),
  benefits: list(d.benefits, 'item'),
  meta: metaOf(d),
})

// ---------- queries ----------
export const getSettings = cache(() =>
  safe(async (p) => {
    const s = (await p.findGlobal({ slug: 'site-settings', depth: 1, overrideAccess: false })) as AnyDoc
    return {
      ...defaultSettings,
      legalName: s.legalName || defaultSettings.legalName,
      brandName: s.brandName || defaultSettings.brandName,
      tagline: s.tagline || defaultSettings.tagline,
      taxCode: s.taxCode || undefined,
      licenseNumber: s.licenseNumber || defaultSettings.licenseNumber,
      address: s.address || defaultSettings.address,
      mapEmbedUrl: s.mapEmbedUrl || undefined,
      latitude: s.latitude ?? undefined,
      longitude: s.longitude ?? undefined,
      workingHours: s.workingHours || defaultSettings.workingHours,
      hotlines: list(s.hotlines, 'number').length ? list(s.hotlines, 'number') : defaultSettings.hotlines,
      email: s.email || defaultSettings.email,
      zaloPhone: s.zaloPhone || defaultSettings.zaloPhone,
      facebookUrl: s.facebookUrl || defaultSettings.facebookUrl,
      profilePdf: mediaUrl(s.profilePdf),
      stats: s.stats?.length ? s.stats.map((x: AnyDoc) => ({ value: x.value, label: x.label })) : DEFAULT_STATS,
      responseTime: s.responseTime || defaultSettings.responseTime,
      licenses: s.licenses?.length
        ? s.licenses.map((l: AnyDoc) => ({ title: l.title, description: l.description, image: mediaUrl(l.image, 'card') }))
        : defaultSettings.licenses,
    } satisfies SettingsVM
  }, defaultSettings),
)

export const getServices = cache(() =>
  safe(async (p) => {
    const r = await p.find({ overrideAccess: false, collection: 'services', sort: 'order', limit: 50, depth: 1 })
    return r.docs.length ? r.docs.map((d) => toServiceVM(d as AnyDoc)) : defaultServiceVMs
  }, defaultServiceVMs),
)

export const getService = cache(async (slug: string) => {
  const all = await getServices()
  return all.find((s) => s.slug === slug) ?? null
})

export const getProjects = cache(() =>
  safe(async (p) => {
    const r = await p.find({ overrideAccess: false, collection: 'projects', sort: '-year', limit: 100, depth: 1 })
    return r.docs.length ? r.docs.map((d) => toProjectVM(d as AnyDoc)) : defaultProjectVMs
  }, defaultProjectVMs),
)

export const getFeaturedProjects = cache(async () => {
  const all = await getProjects()
  const featured = await safe(async (p) => {
    const r = await p.find({ overrideAccess: false, collection: 'projects', where: { featured: { equals: true } }, limit: 6, depth: 1 })
    return r.docs.map((d) => toProjectVM(d as AnyDoc))
  }, [] as ProjectVM[])
  return (featured.length ? featured : all).slice(0, 3)
})

export const getProject = cache(async (slug: string) => (await getProjects()).find((p) => p.slug === slug) ?? null)

export const getPosts = cache((opts: { category?: string; page?: number; limit?: number } = {}) => {
  const { category, page = 1, limit = 9 } = opts
  const fallbackDocs = category ? defaultPostVMs.filter((p) => p.category?.slug === category) : defaultPostVMs
  const fallback = { docs: fallbackDocs, totalPages: 1, page: 1 }
  return safe(async (p) => {
    let where: AnyDoc = {}
    if (category) {
      const c = await p.find({ overrideAccess: false, collection: 'categories', where: { slug: { equals: category } }, limit: 1 })
      if (!c.docs[0]) return { docs: [], totalPages: 1, page: 1 }
      where = { category: { equals: c.docs[0].id } }
    }
    const r = await p.find({ overrideAccess: false, collection: 'posts', where, sort: '-publishedAt', page, limit, depth: 1 })
    if (!r.totalDocs && !category) return fallback
    return { docs: r.docs.map((d) => toPostVM(d as AnyDoc)), totalPages: r.totalPages, page: r.page ?? 1 }
  }, fallback)
})

export const getPost = cache((slug: string) =>
  safe(
    async (p) => {
      const r = await p.find({ overrideAccess: false, collection: 'posts', where: { slug: { equals: slug } }, limit: 1, depth: 2 })
      if (r.docs[0]) return toPostVM(r.docs[0] as AnyDoc)
      return defaultPostVMs.find((x) => x.slug === slug) ?? null
    },
    defaultPostVMs.find((x) => x.slug === slug) ?? null,
  ),
)

export const getCategories = cache(() =>
  safe(async (p) => {
    const r = await p.find({ overrideAccess: false, collection: 'categories', limit: 50 })
    return r.docs.length ? r.docs.map((c) => ({ slug: c.slug as string, title: c.title as string })) : DEFAULT_CATEGORIES
  }, DEFAULT_CATEGORIES),
)

export const getJobs = cache(() =>
  safe(async (p) => {
    const r = await p.find({ overrideAccess: false, collection: 'jobs', where: { status: { equals: 'open' } }, sort: '-createdAt', limit: 100 })
    return r.docs.map((d) => toJobVM(d as AnyDoc))
  }, defaultJobVMs),
)

export const getJob = cache(async (slug: string) => (await getJobs()).find((j) => j.slug === slug) ?? null)

export const getTestimonials = cache(() =>
  safe(
    async (p) => {
      const r = await p.find({ overrideAccess: false, collection: 'testimonials', limit: 12, depth: 1 })
      return r.docs.map((d: AnyDoc) => ({
        name: d.name,
        position: d.position,
        company: d.company,
        content: d.content,
        avatar: mediaUrl(d.avatar, 'thumbnail'),
        rating: d.rating ?? 5,
      }))
    },
    DEFAULT_TESTIMONIALS.map((t): TestimonialVM => ({ ...t, rating: 5 })),
  ),
)

export const getClients = cache(() =>
  safe(async (p) => {
    const r = await p.find({ overrideAccess: false, collection: 'clients', sort: 'order', limit: 24, depth: 1 })
    return r.docs.map((d: AnyDoc) => ({ name: d.name, logo: mediaUrl(d.logo), website: d.website })) as ClientVM[]
  }, [] as ClientVM[]),
)

// ---------- Lĩnh vực (landing page SEO / Ads) ----------
export type IndustryVM = {
  slug: string
  title: string
  navLabel: string
  keyword?: string
  icon: string
  image: string
  intro: string
  painPoints: string[]
  solutions: { title: string; description?: string }[]
  checklist: string[]
  relatedServices: string[]
  gallery: { url: string; alt: string }[]
  faq: { question: string; answer: string }[]
  content?: unknown
  meta?: { title?: string; description?: string; image?: string }
}

const defaultIndustryVMs: IndustryVM[] = DEFAULT_INDUSTRIES.map((d) => ({
  slug: d.slug,
  title: d.title,
  navLabel: d.navLabel,
  keyword: d.keyword,
  icon: d.icon,
  image: IMG[d.image],
  intro: d.intro,
  painPoints: d.painPoints,
  solutions: d.solutions,
  checklist: d.checklist,
  relatedServices: d.relatedServices,
  gallery: [],
  faq: d.faq,
  meta: { title: d.metaTitle, description: d.metaDescription },
}))

const toIndustryVM = (d: AnyDoc): IndustryVM => {
  const fb = defaultIndustryVMs.find((x) => x.slug === d.slug)
  return {
    slug: d.slug,
    title: d.title,
    navLabel: d.navLabel,
    keyword: d.keyword,
    icon: d.icon || 'shield-check',
    image: mediaUrl(d.heroImage, 'hero') || fb?.image || IMG.hero,
    intro: d.intro,
    painPoints: list(d.painPoints, 'item'),
    solutions: (d.solutions ?? []).map((s: AnyDoc) => ({ title: s.title, description: s.description })),
    checklist: list(d.checklist, 'item'),
    relatedServices: (d.relatedServices ?? []).filter((s: unknown) => typeof s === 'object').map((s: AnyDoc) => s.slug),
    gallery: (d.gallery ?? [])
      .filter((g: unknown) => typeof g === 'object')
      .map((g: AnyDoc) => ({ url: mediaUrl(g, 'card')!, alt: g.alt })),
    faq: (d.faq ?? []).map((f: AnyDoc) => ({ question: f.question, answer: f.answer })),
    content: d.content,
    meta: {
      title: d.meta?.title || fb?.meta?.title,
      description: d.meta?.description || fb?.meta?.description,
      image: mediaUrl(d.meta?.image, 'hero'),
    },
  }
}

export const getIndustries = cache(() =>
  safe(async (p) => {
    const r = await p.find({ overrideAccess: false, collection: 'industries', sort: 'order', limit: 50, depth: 1 })
    return r.docs.length ? r.docs.map((d) => toIndustryVM(d as AnyDoc)) : defaultIndustryVMs
  }, defaultIndustryVMs),
)

export const getIndustry = cache(async (slug: string) => (await getIndustries()).find((i) => i.slug === slug) ?? null)
