import { CircleX, Phone, ShieldCheck } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { RichText } from '@payloadcms/richtext-lexical/react'
import { QuickQuoteForm } from '@/components/forms/QuickQuoteForm'
import { Icon } from '@/components/Icon'
import { JsonLd } from '@/components/JsonLd'
import { CtaBand, Faq, PageHero, ProjectCard, ServiceCard } from '@/components/ui'
import { getIndustries, getIndustry, getProjects, getServices, getSettings } from '@/lib/data'
import { SITE_URL, formatPhone, telHref } from '@/lib/utils'

/* eslint-disable @next/next/no-img-element */

export const revalidate = 300
type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return (await getIndustries()).map((i) => ({ slug: i.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const d = await getIndustry((await params).slug)
  if (!d) return {}
  const title = d.meta?.title || `${d.title} tại TP.HCM | Bảo Vệ Thăng Long`
  const description = d.meta?.description || d.intro.slice(0, 160)
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: `/linh-vuc/${d.slug}` },
    openGraph: { title, description, images: [d.meta?.image || d.image] },
  }
}

function H2({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-6 flex items-center gap-3 text-h3 font-bold md:text-h2">
      <span className="h-8 w-1.5 rounded-full bg-accent" aria-hidden />
      {children}
    </h2>
  )
}

export default async function IndustryPage({ params }: Props) {
  const { slug } = await params
  const [d, s, services, projects, all] = await Promise.all([getIndustry(slug), getSettings(), getServices(), getProjects(), getIndustries()])
  if (!d) notFound()
  const hotline = s.hotlines[0]
  const related = services.filter((x) => d.relatedServices.includes(x.slug))
  const primaryService = d.relatedServices[0]
  const relProjects = projects.filter((p) => p.services.some((x) => d.relatedServices.includes(x.slug))).slice(0, 3)
  const others = all.filter((x) => x.slug !== d.slug)

  const ld = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: d.title,
      serviceType: d.keyword || d.title,
      description: d.intro,
      provider: { '@type': 'SecurityService', name: s.brandName, telephone: hotline, url: SITE_URL },
      areaServed: 'Thành phố Hồ Chí Minh',
      url: `${SITE_URL}/linh-vuc/${d.slug}`,
    },
    d.faq.length && {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: d.faq.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
    },
  ].filter(Boolean)

  const form = (
    <div className="card border-t-4 border-t-accent p-5 shadow-soft md:p-6">
      <QuickQuoteForm
        defaultService={primaryService}
        extraField="posts"
        title={`Báo giá ${d.keyword || 'dịch vụ'}`}
        desc={`Khảo sát miễn phí – phản hồi trong ${s.responseTime}.`}
      />
    </div>
  )

  return (
    <>
      <PageHero title={d.title} desc={d.intro} image={d.image} crumbs={[{ href: '/linh-vuc', label: 'Lĩnh vực' }, { label: d.navLabel }]}>
        <div className="flex flex-col gap-3 pt-2 sm:flex-row">
          <Link href={`/bao-gia${primaryService ? `?dich-vu=${primaryService}` : ''}`} className="btn-primary">
            Nhận báo giá miễn phí
          </Link>
          <a href={telHref(hotline)} className="btn-outline-light">
            <Phone className="size-4 text-accent" aria-hidden /> Gọi {formatPhone(hotline)}
          </a>
        </div>
        <ul className="flex flex-wrap gap-x-5 gap-y-2 pt-2 text-body-sm text-white/85">
          {d.checklist.map((c) => (
            <li key={c} className="inline-flex items-center gap-1.5">
              <ShieldCheck className="size-4 text-accent" aria-hidden /> {c}
            </li>
          ))}
        </ul>
      </PageHero>

      <div className="container-x grid gap-10 py-10 md:py-section-md lg:grid-cols-12 lg:gap-12">
        <article className="flex flex-col gap-14 lg:col-span-8">
          {d.painPoints.length > 0 && (
            <section>
              <H2>Vấn đề thường gặp khi {d.keyword || 'bảo vệ'}</H2>
              <ul className="grid gap-3 md:grid-cols-2">
                {d.painPoints.map((p) => (
                  <li key={p} className="flex gap-3 rounded-md bg-accent-soft/60 p-4 text-body">
                    <CircleX className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden />
                    {p}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Mobile: form giữa nội dung */}
          <div className="lg:hidden">{form}</div>

          {d.solutions.length > 0 && (
            <section>
              <H2>Giải pháp {d.keyword || 'bảo vệ'} của Thăng Long</H2>
              <div className="grid gap-4 sm:grid-cols-2">
                {d.solutions.map((x, i) => (
                  <div key={x.title} className="card card-hover p-5 md:p-6">
                    <span className="flex size-10 items-center justify-center rounded-md bg-primary text-label-lg font-bold text-white">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <h3 className="mt-4 text-title-lg font-semibold">{x.title}</h3>
                    {x.description && <p className="mt-2 text-body text-muted">{x.description}</p>}
                  </div>
                ))}
              </div>
            </section>
          )}

          {d.gallery.length > 0 && (
            <section>
              <H2>Hình ảnh thực tế</H2>
              <div className="no-scrollbar -mx-4 flex snap-x gap-3 overflow-x-auto px-4 md:mx-0 md:grid md:grid-cols-3 md:px-0">
                {d.gallery.map((g) => (
                  <img key={g.url} src={g.url} alt={g.alt} loading="lazy" className="h-52 w-[75%] shrink-0 snap-start rounded-lg object-cover md:w-full" />
                ))}
              </div>
            </section>
          )}

          {Boolean(d.content) && (
            <div className="prose-content">
              <RichText data={d.content as never} />
            </div>
          )}

          {related.length > 0 && (
            <section>
              <H2>Dịch vụ phù hợp</H2>
              <div className="grid gap-4 sm:grid-cols-2">
                {related.map((sv) => (
                  <ServiceCard key={sv.slug} s={sv} />
                ))}
              </div>
            </section>
          )}

          {d.faq.length > 0 && (
            <section>
              <H2>Câu hỏi thường gặp về {d.keyword || 'dịch vụ'}</H2>
              <Faq items={d.faq} />
            </section>
          )}
        </article>

        <aside className="hidden lg:col-span-4 lg:block">
          <div className="sticky top-28 flex flex-col gap-6">
            {form}
            <nav className="card p-5" aria-label="Lĩnh vực khác">
              <h3 className="mb-3 text-title-md font-semibold">Lĩnh vực khác</h3>
              <ul>
                {others.map((o) => (
                  <li key={o.slug}>
                    <Link href={`/linh-vuc/${o.slug}`} className="flex min-h-11 items-center gap-3 border-b border-outline py-2 text-body-sm hover:text-accent">
                      <Icon name={o.icon} className="size-4 text-accent" /> {o.navLabel}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </aside>
      </div>

      {relProjects.length > 0 && (
        <section className="section bg-surface-alt">
          <div className="container-x">
            <h2 className="heading-xl mb-8">Dự án tiêu biểu</h2>
            <div className="no-scrollbar -mx-4 flex snap-x gap-4 overflow-x-auto px-4 md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:px-0">
              {relProjects.map((p) => (
                <div key={p.slug} className="w-[85%] shrink-0 snap-start md:w-auto">
                  <ProjectCard p={p} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="container-x py-10 lg:hidden">
        <h2 className="mb-4 text-title-lg font-semibold">Lĩnh vực khác</h2>
        <div className="grid grid-cols-2 gap-3">
          {others.map((o) => (
            <Link key={o.slug} href={`/linh-vuc/${o.slug}`} className="card flex min-h-16 items-center gap-2 p-3 text-label-lg font-semibold">
              <Icon name={o.icon} className="size-5 shrink-0 text-accent" /> {o.navLabel}
            </Link>
          ))}
        </div>
      </section>

      <CtaBand hotline={hotline} zalo={s.zaloPhone} />
      <JsonLd data={ld} />
    </>
  )
}
