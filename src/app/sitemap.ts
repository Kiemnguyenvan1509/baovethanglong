import type { MetadataRoute } from 'next'
import { getIndustries, getJobs, getPosts, getProjects, getServices } from '@/lib/data'
import { SITE_URL } from '@/lib/utils'

export const revalidate = 3600

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [services, projects, posts, jobs, industries] = await Promise.all([getServices(), getProjects(), getPosts({ limit: 1000 }), getJobs(), getIndustries()])
  const now = new Date()
  const page = (path: string, priority = 0.7, freq: 'weekly' | 'monthly' | 'daily' = 'weekly') => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency: freq,
    priority,
  })
  return [
    page('/', 1, 'daily'),
    page('/gioi-thieu', 0.6, 'monthly'),
    page('/dich-vu', 0.9),
    ...services.map((s) => page(`/dich-vu/${s.slug}`, 0.9)),
    page('/linh-vuc', 0.8),
    ...industries.map((i) => page(`/linh-vuc/${i.slug}`, 0.9)),
    page('/du-an', 0.6),
    ...projects.map((p) => page(`/du-an/${p.slug}`, 0.5, 'monthly')),
    page('/tuyen-dung', 0.7, 'daily'),
    ...jobs.map((j) => page(`/tuyen-dung/${j.slug}`, 0.6)),
    page('/tin-tuc', 0.7, 'daily'),
    ...posts.docs.map((p) => ({ ...page(`/tin-tuc/${p.slug}`, 0.6, 'monthly'), lastModified: p.publishedAt ? new Date(p.publishedAt) : now })),
    page('/bao-gia', 0.8, 'monthly'),
    page('/lien-he', 0.6, 'monthly'),
  ]
}
