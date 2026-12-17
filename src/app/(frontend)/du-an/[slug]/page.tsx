import { Building2, CalendarDays, MapPin, Quote, Shield, Target, Trophy, Users } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { CtaBand, PageHero, ProjectCard, categoryLabel } from '@/components/ui'
import { getProject, getProjects, getSettings } from '@/lib/data'
import { seoTitle } from '@/lib/utils'

/* eslint-disable @next/next/no-img-element */

export const revalidate = 300
type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return (await getProjects()).map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await getProject((await params).slug)
  if (!p) return {}
  return {
    title: seoTitle(p.meta?.title?.replace(/ \| Bảo Vệ Thăng Long$/, '') || p.title),
    description: p.meta?.description || p.excerpt,
    alternates: { canonical: `/du-an/${p.slug}` },
    openGraph: { images: [p.meta?.image || p.image] },
  }
}

export default async function ProjectDetail({ params }: Props) {
  const { slug } = await params
  const [p, all, s] = await Promise.all([getProject(slug), getProjects(), getSettings()])
  if (!p) notFound()
  const related = all.filter((x) => x.slug !== p.slug).slice(0, 3)

  const info = [
    { icon: Building2, label: 'Khách hàng', value: p.client || categoryLabel(p.category) },
    { icon: MapPin, label: 'Địa điểm', value: p.location },
    { icon: Users, label: 'Quy mô', value: p.guards ? `${p.guards} bảo vệ${p.schedule ? ` · ${p.schedule}` : ''}` : undefined },
    { icon: CalendarDays, label: 'Thời gian', value: [p.year, p.duration].filter(Boolean).join(' · ') || undefined },
  ].filter((x) => x.value)

  const story = [
    { icon: Target, title: 'Thách thức', text: p.challenge },
    { icon: Shield, title: 'Giải pháp', text: p.solution },
    { icon: Trophy, title: 'Kết quả', text: p.result },
  ].filter((x) => x.text)

  return (
    <>
      <PageHero title={p.title} desc={p.excerpt} image={p.image} crumbs={[{ href: '/du-an', label: 'Dự án' }, { label: p.title }]}>
        <span className="self-start rounded-full bg-accent px-3 py-1 text-label-md font-semibold text-on-accent">{categoryLabel(p.category)}</span>
      </PageHero>

      <div className="container-x relative z-10 -mt-6 md:-mt-10">
        <dl className="card grid grid-cols-2 divide-outline shadow-xl lg:grid-cols-4 lg:divide-x">
          {info.map(({ icon: Ico, label, value }, i) => (
            <div key={label} className={`flex items-start gap-3 p-4 md:p-6 ${i < 2 ? 'border-b border-outline lg:border-b-0' : ''}`}>
              <Ico className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden />
              <div>
                <dt className="text-label-md text-muted">{label}</dt>
                <dd className="text-label-lg font-semibold md:text-title-md">{value}</dd>
              </div>
            </div>
          ))}
        </dl>
      </div>

      <div className="container-x grid gap-10 py-12 md:py-section-md lg:grid-cols-12">
        <div className="flex flex-col gap-10 lg:col-span-8">
          {story.map(({ icon: Ico, title, text }) => (
            <section key={title} className="flex gap-4 md:gap-6">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-md bg-primary text-accent">
                <Ico className="size-6" aria-hidden />
              </span>
              <div>
                <h2 className="text-h3 font-bold">{title}</h2>
                <p className="mt-2 text-body-lg text-muted">{text}</p>
              </div>
            </section>
          ))}
        </div>
        {p.metrics.length > 0 && (
          <aside className="grid grid-cols-2 gap-3 self-start lg:col-span-4 lg:grid-cols-1">
            {p.metrics.map((m) => (
              <div key={m.label} className="rounded-lg bg-primary p-5 text-on-primary">
                <p className="text-h2 font-bold text-accent tabular-nums">{m.value}</p>
                <p className="text-body-sm text-on-dark-muted">{m.label}</p>
              </div>
            ))}
          </aside>
        )}
      </div>

      {p.gallery.length > 0 && (
        <section className="container-x pb-12">
          <h2 className="mb-6 text-h3 font-bold">Hình ảnh dự án</h2>
          <div className="no-scrollbar -mx-4 flex snap-x gap-3 overflow-x-auto px-4 md:mx-0 md:grid md:grid-cols-3 md:px-0">
            {p.gallery.map((g) => (
              <a key={g.url} href={g.url} target="_blank" rel="noopener noreferrer" className="w-[80%] shrink-0 snap-start md:w-auto">
                <img src={g.url} alt={g.alt} loading="lazy" className="h-56 w-full rounded-lg object-cover md:h-64" />
              </a>
            ))}
          </div>
        </section>
      )}

      {p.testimonial?.quote && (
        <section className="bg-surface-alt py-12 md:py-section-md">
          <figure className="container-x max-w-3xl text-center">
            <Quote className="mx-auto size-10 text-accent" aria-hidden />
            <blockquote className="mt-4 text-title-lg font-medium md:text-h3">“{p.testimonial.quote}”</blockquote>
            <figcaption className="mt-4 text-body text-muted">
              <b className="text-on-surface">{p.testimonial.author}</b>
              {p.testimonial.position && ` – ${p.testimonial.position}`}
            </figcaption>
          </figure>
        </section>
      )}

      {related.length > 0 && (
        <section className="section">
          <div className="container-x">
            <div className="mb-8 flex items-end justify-between gap-4">
              <h2 className="heading-xl">Dự án khác</h2>
              <Link href="/du-an" className="text-label-lg font-semibold text-primary">
                Tất cả →
              </Link>
            </div>
            <div className="no-scrollbar -mx-4 flex snap-x gap-4 overflow-x-auto px-4 md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:px-0">
              {related.map((r) => (
                <div key={r.slug} className="w-[85%] shrink-0 snap-start md:w-auto">
                  <ProjectCard p={r} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
      <CtaBand hotline={s.hotlines[0]} zalo={s.zaloPhone} />
    </>
  )
}
