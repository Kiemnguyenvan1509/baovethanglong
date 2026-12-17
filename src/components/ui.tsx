import { ArrowRight, Briefcase, CalendarDays, Clock, MapPin, Phone, Users, Wallet } from 'lucide-react'
import Link from 'next/link'
import { Icon } from '@/components/Icon'
import { ZaloIcon } from '@/components/BrandIcons'
import type { JobVM, PostVM, ProjectVM, ServiceVM } from '@/lib/data'
import { JOB_TYPES, PROJECT_CATEGORIES } from '@/lib/constants'
import { JsonLd } from '@/components/JsonLd'
import { SITE_URL, cn, formatDate, formatPhone, telHref, zaloHref } from '@/lib/utils'

/* eslint-disable @next/next/no-img-element */

export function SectionHeading({
  eyebrow,
  title,
  desc,
  center,
  light,
  action,
}: {
  eyebrow?: string
  title: string
  desc?: string
  center?: boolean
  light?: boolean
  action?: React.ReactNode
}) {
  return (
    <div className={cn('mb-8 flex flex-wrap items-end justify-between gap-6 md:mb-12', center && 'justify-center text-center')}>
      <div className={cn('flex max-w-2xl flex-col gap-3', center ? 'items-center' : 'items-start')}>
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h2 className={cn('heading-xl', light ? 'text-on-primary' : 'text-on-surface')}>{title}</h2>
        {desc && <p className={cn('text-body text-pretty', light ? 'text-on-dark-muted' : 'text-muted')}>{desc}</p>}
      </div>
      {action}
    </div>
  )
}

export function Breadcrumbs({ items }: { items: { href?: string; label: string }[] }) {
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.label,
      ...(it.href ? { item: `${SITE_URL}${it.href === '/' ? '' : it.href}` } : {}),
    })),
  }
  return (
    <nav aria-label="Đường dẫn" className="text-body-sm text-on-dark-muted">
      <JsonLd data={ld} />
      {/* Mobile: chỉ hiện "← mục cha" */}
      {items.length > 1 && items[items.length - 2].href && (
        <Link href={items[items.length - 2].href!} className="inline-flex min-h-10 items-center md:hidden">
          ← {items[items.length - 2].label}
        </Link>
      )}
      <ol className="hidden flex-wrap items-center gap-1.5 md:flex">
        {items.map((it, i) => (
          <li key={i} className="flex items-center gap-1.5">
            {i > 0 && <span aria-hidden>/</span>}
            {it.href ? (
              <Link href={it.href} className="hover:text-accent">
                {it.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-on-primary">
                {it.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}

export function PageHero({
  title,
  desc,
  image,
  crumbs,
  children,
}: {
  title: string
  desc?: string
  image?: string
  crumbs: { href?: string; label: string }[]
  children?: React.ReactNode
}) {
  return (
    <section className="relative overflow-hidden bg-primary text-on-primary">
      {image && <img src={image} alt="" className="absolute inset-0 size-full object-cover" />}
      <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/90 to-primary/60" />
      <div className="glow-red absolute inset-0" aria-hidden />
      <div className="slash-red absolute bottom-0 left-0 h-1.5 w-48 md:w-64" aria-hidden />
      <div className="container-x relative flex flex-col gap-4 py-10 md:py-16 lg:py-20">
        <Breadcrumbs items={[{ href: '/', label: 'Trang chủ' }, ...crumbs]} />
        <h1 className="max-w-3xl text-display-m font-bold md:text-h1 lg:text-[48px] lg:leading-[56px]">{title}</h1>
        {desc && <p className="max-w-2xl text-body text-on-dark-muted md:text-body-lg">{desc}</p>}
        {children}
      </div>
    </section>
  )
}

export function CtaBand({ hotline, zalo }: { hotline: string; zalo: string }) {
  return (
    <section className="relative overflow-hidden bg-accent py-12 text-white md:py-section-md">
      <div className="absolute inset-0 bg-[radial-gradient(70%_120%_at_100%_0%,rgb(0_0_0/0.35),transparent_60%)]" aria-hidden />
      <div className="absolute -right-10 -bottom-10 size-72 rounded-full border-[28px] border-white/10" aria-hidden />
      <div className="container-x relative flex flex-col items-center justify-between gap-6 text-center lg:flex-row lg:text-left">
        <div className="flex flex-col gap-2">
          <h2 className="heading-xl">Cần phương án bảo vệ cho doanh nghiệp?</h2>
          <p className="text-body-lg text-white/85">Khảo sát và báo giá miễn phí – phản hồi trong 30 phút.</p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Link href="/bao-gia" className="btn w-full bg-white text-accent shadow-lg hover:bg-white/90 sm:w-auto">
            Nhận báo giá <ArrowRight className="size-4" aria-hidden />
          </Link>
          <a href={zaloHref(zalo)} target="_blank" rel="noopener noreferrer" className="btn w-full bg-primary text-white hover:bg-primary-container sm:w-auto">
            <ZaloIcon className="size-5" /> Chat Zalo
          </a>
          <a href={telHref(hotline)} className="btn w-full border border-white/70 text-white sm:hidden">
            <Phone className="size-4" aria-hidden /> {formatPhone(hotline)}
          </a>
        </div>
      </div>
    </section>
  )
}

export function ServiceCard({ s, eager }: { s: ServiceVM; eager?: boolean }) {
  return (
    <article className="card card-hover group flex h-full flex-col overflow-hidden">
      <Link href={`/dich-vu/${s.slug}`} className="flex h-full flex-col" aria-label={s.title}>
        <div className="relative h-44 overflow-hidden md:h-52">
          <img src={s.image} alt={s.title} loading={eager ? "eager" : "lazy"} className="size-full object-cover transition-transform duration-500 group-hover:scale-105" />
        </div>
        <div className="flex flex-1 flex-col gap-3 p-5 md:p-6">
          <span className="relative z-10 -mt-11 flex size-11 items-center justify-center rounded-md border-2 border-surface bg-primary text-accent shadow-md md:-mt-12">
            <Icon name={s.icon} className="size-5" />
          </span>
          <h3 className="text-title-lg font-semibold text-on-surface">{s.title}</h3>
          <p className="line-clamp-2 text-body text-muted">{s.shortDescription}</p>
          <span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-label-lg font-semibold text-primary group-hover:text-accent">
            Xem chi tiết <ArrowRight className="size-4" aria-hidden />
          </span>
        </div>
      </Link>
    </article>
  )
}

export const categoryLabel = (v: string) => PROJECT_CATEGORIES.find((c) => c.value === v)?.label ?? v
export const jobTypeLabel = (v: string) => JOB_TYPES.find((c) => c.value === v)?.label ?? v

export function ProjectCard({ p, tall }: { p: ProjectVM; tall?: boolean }) {
  return (
    <Link
      href={`/du-an/${p.slug}`}
      className={cn('group relative block overflow-hidden rounded-lg shadow-sm', tall ? 'h-96 md:h-[440px]' : 'h-80 md:h-96')}
    >
      <img src={p.image} alt={p.title} loading="lazy" className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/40 to-transparent" />
      <div className="absolute inset-0 flex items-center justify-center bg-accent/85 opacity-0 transition-opacity duration-300 md:group-hover:opacity-100">
        <span className="btn-navy">Xem dự án →</span>
      </div>
      <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 p-5 text-on-primary md:group-hover:opacity-0">
        <span className="self-start rounded-full bg-accent px-3 py-1 text-label-sm font-semibold text-on-accent">
          {categoryLabel(p.category)}
        </span>
        <h3 className="text-title-lg font-semibold">{p.title}</h3>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-body-sm text-on-dark-muted">
          {p.location && (
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="size-3.5 text-accent" aria-hidden />
              {p.location}
            </span>
          )}
          {p.guards && (
            <span className="inline-flex items-center gap-1.5 tabular-nums">
              <Users className="size-3.5 text-accent" aria-hidden />
              {p.guards} bảo vệ{p.schedule ? ` · ${p.schedule}` : ''}
            </span>
          )}
        </div>
      </div>
    </Link>
  )
}

export function PostCard({ p }: { p: PostVM }) {
  return (
    <article className="card card-hover group flex h-full flex-col overflow-hidden">
      <Link href={`/tin-tuc/${p.slug}`} className="flex h-full flex-col">
        <div className="h-48 overflow-hidden">
          <img src={p.image} alt={p.title} loading="lazy" className="size-full object-cover transition-transform duration-500 group-hover:scale-105" />
        </div>
        <div className="flex flex-1 flex-col gap-3 p-5 md:p-6">
          <div className="flex items-center justify-between gap-2 text-label-md">
            {p.category && <span className="rounded-full bg-primary-soft px-2.5 py-1 font-semibold text-primary">{p.category.title}</span>}
            <span className="inline-flex items-center gap-1.5 text-muted">
              <CalendarDays className="size-3.5" aria-hidden />
              {formatDate(p.publishedAt)}
            </span>
          </div>
          <h3 className="line-clamp-2 text-title-lg font-semibold text-on-surface group-hover:text-primary">{p.title}</h3>
          {p.excerpt && <p className="line-clamp-3 text-body-sm text-muted">{p.excerpt}</p>}
          <span className="mt-auto inline-flex items-center gap-1.5 pt-1 text-label-md text-muted">
            <Clock className="size-3.5" aria-hidden /> {p.readingTime ?? 3} phút đọc
          </span>
        </div>
      </Link>
    </article>
  )
}

export function JobCard({ j }: { j: JobVM }) {
  return (
    <article className="card card-hover flex flex-col gap-4 p-5 md:flex-row md:items-center md:justify-between md:p-6">
      <div className="flex flex-col gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-primary-soft px-2.5 py-1 text-label-sm font-semibold text-primary">{jobTypeLabel(j.type)}</span>
          {j.quantity && <span className="text-label-md text-muted">Cần tuyển {j.quantity} người</span>}
        </div>
        <h3 className="text-title-lg font-semibold">
          <Link href={`/tuyen-dung/${j.slug}`} className="hover:text-primary">
            {j.title}
          </Link>
        </h3>
        <div className="flex flex-wrap gap-x-5 gap-y-1 text-body-sm text-muted">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="size-4 text-accent" aria-hidden />
            {j.location}
          </span>
          <span className="inline-flex items-center gap-1.5 font-semibold text-on-accent-soft">
            <Wallet className="size-4 text-accent" aria-hidden />
            {j.salary}
          </span>
          {j.deadline && (
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays className="size-4 text-accent" aria-hidden />
              Hạn nộp {formatDate(j.deadline)}
            </span>
          )}
        </div>
      </div>
      <Link href={`/tuyen-dung/${j.slug}`} className="btn-primary w-full md:w-auto">
        <Briefcase className="size-4" aria-hidden /> Ứng tuyển
      </Link>
    </article>
  )
}

export function Faq({ items }: { items: { question: string; answer: string }[] }) {
  return (
    <div className="flex flex-col gap-3">
      {items.map((f, i) => (
        <details key={i} className="group card overflow-hidden" open={i === 0}>
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-title-md font-semibold">
            {f.question}
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary-soft text-primary transition-transform group-open:rotate-45" aria-hidden>
              +
            </span>
          </summary>
          <p className="px-5 pb-5 text-body text-muted">{f.answer}</p>
        </details>
      ))}
    </div>
  )
}

export function Pagination({ page, totalPages, base }: { page: number; totalPages: number; base: string }) {
  if (totalPages <= 1) return null
  const href = (p: number) => `${base}${base.includes('?') ? '&' : '?'}trang=${p}`
  return (
    <nav aria-label="Phân trang" className="mt-10 flex items-center justify-center gap-2">
      {page > 1 && (
        <Link href={href(page - 1)} className="btn-outline min-h-11 px-4" aria-label="Trang trước">
          ‹
        </Link>
      )}
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
        <Link
          key={p}
          href={href(p)}
          aria-current={p === page ? 'page' : undefined}
          className={cn('btn min-h-11 min-w-11 px-3', p === page ? 'bg-primary text-on-primary' : 'border border-outline bg-surface')}
        >
          {p}
        </Link>
      ))}
      {page < totalPages && (
        <Link href={href(page + 1)} className="btn-outline min-h-11 px-4" aria-label="Trang sau">
          ›
        </Link>
      )}
    </nav>
  )
}
