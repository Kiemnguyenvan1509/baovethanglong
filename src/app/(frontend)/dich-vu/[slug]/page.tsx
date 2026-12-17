import { CircleCheck, Phone } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { RichText } from '@payloadcms/richtext-lexical/react'
import { QuickQuoteForm } from '@/components/forms/QuickQuoteForm'
import { Icon } from '@/components/Icon'
import { JsonLd } from '@/components/JsonLd'
import { CtaBand, Faq, PageHero, ProjectCard } from '@/components/ui'
import { getProjects, getService, getServices, getSettings } from '@/lib/data'
import { IMG } from '@/lib/images'
import { SERVICE_SEO } from '@/content/seo'
import { SITE_URL, formatPhone, telHref } from '@/lib/utils'

/* eslint-disable @next/next/no-img-element */

export const revalidate = 300

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return (await getServices()).map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = await getService((await params).slug)
  if (!s) return {}
  return {
    title: { absolute: s.meta?.title || SERVICE_SEO[s.slug]?.title || `${s.title} tại TP.HCM | Bảo Vệ Thăng Long` },
    description: s.meta?.description || SERVICE_SEO[s.slug]?.description || s.shortDescription,
    alternates: { canonical: `/dich-vu/${s.slug}` },
    openGraph: { images: [s.meta?.image || s.image] },
  }
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-5">
      <h2 className="flex items-center gap-3 text-h3 font-bold">
        <span className="h-7 w-1.5 rounded-full bg-accent" aria-hidden />
        {title}
      </h2>
      {children}
    </section>
  )
}

export default async function ServiceDetail({ params }: Props) {
  const { slug } = await params
  const [svc, all, settings, projects] = await Promise.all([getService(slug), getServices(), getSettings(), getProjects()])
  if (!svc) notFound()
  const others = all.filter((s) => s.slug !== svc.slug)
  const related = projects.filter((p) => p.services.some((x) => x.slug === svc.slug)).slice(0, 3)
  const relatedProjects = related.length ? related : projects.slice(0, 3)
  const hotline = settings.hotlines[0]

  const ld = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: svc.title,
      description: svc.shortDescription,
      provider: { '@type': 'SecurityService', name: settings.brandName, telephone: hotline },
      areaServed: 'TP. Hồ Chí Minh',
      url: `${SITE_URL}/dich-vu/${svc.slug}`,
    },
    svc.faq.length && {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: svc.faq.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
    },
  ].filter(Boolean)

  const quoteCard = (
    <div className="card p-5 shadow-soft md:p-6">
      <QuickQuoteForm
        defaultService={svc.slug}
        extraField="posts"
        title="Nhận báo giá dịch vụ này"
        desc={`Miễn phí khảo sát – phản hồi trong ${settings.responseTime}.`}
      />
    </div>
  )

  return (
    <>
      <PageHero
        title={SERVICE_SEO[svc.slug]?.h1 || svc.title}
        desc={svc.shortDescription}
        image={svc.image}
        crumbs={[{ href: '/dich-vu', label: 'Dịch vụ' }, { label: svc.title }]}
      >
        <div className="flex flex-col gap-3 pt-2 sm:flex-row">
          <Link href={`/bao-gia?dich-vu=${svc.slug}`} className="btn-primary">
            Nhận báo giá dịch vụ này
          </Link>
          <a href={telHref(hotline)} className="btn-outline-light">
            <Phone className="size-4 text-accent" aria-hidden /> {formatPhone(hotline)}
          </a>
        </div>
      </PageHero>

      <div className="container-x grid gap-10 py-10 md:py-section-md lg:grid-cols-12 lg:gap-12">
        <article className="flex flex-col gap-12 lg:col-span-8">
          {svc.intro && <p className="text-body-lg text-muted">{svc.intro}</p>}

          {svc.audiences.length > 0 && (
            <Block title="Đối tượng phục vụ">
              <div className="grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
                {svc.audiences.map((a) => (
                  <span key={a} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-outline bg-surface-alt px-4 text-label-lg font-semibold text-primary">
                    <Icon name={svc.icon} className="size-4 shrink-0 text-accent" /> {a}
                  </span>
                ))}
              </div>
            </Block>
          )}

          {svc.scope.length > 0 && (
            <Block title="Phạm vi công việc">
              <ul className="grid gap-3 md:grid-cols-2">
                {svc.scope.map((x) => (
                  <li key={x} className="flex gap-3 text-body">
                    <CircleCheck className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden />
                    {x}
                  </li>
                ))}
              </ul>
            </Block>
          )}

          {/* Mobile/tablet: form báo giá chèn giữa nội dung */}
          <div className="lg:hidden">{quoteCard}</div>

          {svc.process.length > 0 && (
            <Block title="Quy trình triển khai">
              <ol className="relative ml-5 flex flex-col gap-6 border-l-2 border-accent/40 pl-8">
                {svc.process.map((p, i) => (
                  <li key={p.title} className="relative">
                    <span className="absolute top-0 -left-[49px] flex size-9 items-center justify-center rounded-full bg-accent text-label-lg font-bold text-on-accent ring-4 ring-surface">
                      {i + 1}
                    </span>
                    <h3 className="text-title-md font-semibold">{p.title}</h3>
                    {p.description && <p className="mt-1 text-body text-muted">{p.description}</p>}
                  </li>
                ))}
              </ol>
            </Block>
          )}

          {svc.equipment.length > 0 && (
            <Block title="Trang thiết bị">
              <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
                {svc.equipment.map((x) => (
                  <div key={x} className="card flex min-h-16 items-center gap-3 p-4 text-label-lg font-semibold">
                    <span className="size-2 rounded-full bg-accent" aria-hidden /> {x}
                  </div>
                ))}
              </div>
            </Block>
          )}

          {svc.standards.length > 0 && (
            <Block title="Tiêu chuẩn nhân sự">
              <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                {svc.standards.map((x) => (
                  <div key={x.label} className="rounded-lg bg-primary p-4 text-center text-on-primary md:p-5">
                    <p className="text-h3 font-bold text-accent">{x.value}</p>
                    <p className="text-body-sm text-on-dark-muted">{x.label}</p>
                  </div>
                ))}
              </div>
            </Block>
          )}

          {svc.pricingFactors.length > 0 && (
            <Block title="Chi phí phụ thuộc vào">
              <div className="grid gap-3 sm:grid-cols-2">
                {svc.pricingFactors.map((x, i) => (
                  <div key={x.title} className="card flex gap-4 p-5">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-accent-soft text-label-lg font-bold text-on-accent-soft">
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="text-title-md font-semibold">{x.title}</h3>
                      {x.description && <p className="text-body-sm text-muted">{x.description}</p>}
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-body-sm text-muted">
                Mỗi mục tiêu có đặc thù riêng – vui lòng <Link href={`/bao-gia?dich-vu=${svc.slug}`} className="font-semibold text-primary underline">gửi yêu cầu</Link> để nhận báo giá chính xác sau khảo sát miễn phí.
              </p>
            </Block>
          )}

          {Boolean(svc.content) && (
            <div className="prose-content">
              <RichText data={svc.content as never} />
            </div>
          )}

          <Block title="Hình ảnh triển khai">
            <div className="no-scrollbar -mx-4 flex snap-x gap-3 overflow-x-auto px-4 md:mx-0 md:grid md:grid-cols-3 md:px-0">
              {(svc.gallery.length
                ? svc.gallery
                : [
                    { url: svc.image, alt: svc.title },
                    { url: IMG.nightPatrol, alt: 'Ca trực đêm' },
                    { url: IMG.teamBriefing, alt: 'Giao ban đầu ca' },
                  ]
              ).map((g) => (
                <img key={g.url} src={g.url} alt={g.alt} loading="lazy" className="h-48 w-[75%] shrink-0 snap-start rounded-lg object-cover md:h-44 md:w-full" />
              ))}
            </div>
          </Block>

          {svc.faq.length > 0 && (
            <Block title="Câu hỏi thường gặp">
              <Faq items={svc.faq} />
            </Block>
          )}
        </article>

        <aside className="hidden lg:col-span-4 lg:block">
          <div className="sticky top-28 flex flex-col gap-6">
            {quoteCard}
            <a href={telHref(hotline)} className="flex items-center gap-4 rounded-lg bg-primary p-5 text-on-primary">
              <span className="flex size-12 items-center justify-center rounded-full bg-accent text-on-accent">
                <Phone className="size-5" aria-hidden />
              </span>
              <span>
                <span className="block text-body-sm text-on-dark-muted">Hotline 24/7</span>
                <span className="text-h3 font-bold tabular-nums">{formatPhone(hotline)}</span>
              </span>
            </a>
            <nav className="card p-5" aria-label="Dịch vụ khác">
              <h3 className="mb-3 text-title-md font-semibold">Dịch vụ khác</h3>
              <ul className="flex flex-col">
                {others.map((o) => (
                  <li key={o.slug}>
                    <Link href={`/dich-vu/${o.slug}`} className="flex min-h-11 items-center gap-3 border-b border-outline py-2 text-body-sm hover:text-primary">
                      <Icon name={o.icon} className="size-4 text-accent" /> {o.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </aside>
      </div>

      {relatedProjects.length > 0 && (
        <section className="section bg-surface-alt">
          <div className="container-x">
            <h2 className="heading-xl mb-8">Dự án liên quan</h2>
            <div className="no-scrollbar -mx-4 flex snap-x gap-4 overflow-x-auto px-4 md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:px-0">
              {relatedProjects.map((p) => (
                <div key={p.slug} className="w-[85%] shrink-0 snap-start md:w-auto">
                  <ProjectCard p={p} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Mobile: dịch vụ khác */}
      <section className="container-x py-10 lg:hidden">
        <h2 className="mb-4 text-title-lg font-semibold">Dịch vụ khác</h2>
        <div className="grid grid-cols-2 gap-3">
          {others.map((o) => (
            <Link key={o.slug} href={`/dich-vu/${o.slug}`} className="card flex min-h-20 flex-col gap-2 p-4 text-label-lg font-semibold">
              <Icon name={o.icon} className="size-5 text-accent" /> {o.title}
            </Link>
          ))}
        </div>
      </section>

      <CtaBand hotline={hotline} zalo={settings.zaloPhone} />
      <JsonLd data={ld} />
    </>
  )
}
