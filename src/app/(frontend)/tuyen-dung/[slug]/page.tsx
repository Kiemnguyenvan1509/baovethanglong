import { CalendarDays, CircleCheck, MapPin, Users, Wallet } from 'lucide-react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ApplyForm } from '@/components/forms/ApplyForm'
import { JsonLd } from '@/components/JsonLd'
import { JobCard, PageHero, jobTypeLabel } from '@/components/ui'
import { getJob, getJobs, getSettings } from '@/lib/data'
import { IMG } from '@/lib/images'
import { SITE_URL, formatDate } from '@/lib/utils'
import { MobileApplyBar } from './MobileApplyBar'

export const revalidate = 300
type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return (await getJobs()).map((j) => ({ slug: j.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const j = await getJob((await params).slug)
  if (!j) return {}
  return {
    title: j.meta?.title?.replace(/ \| Bảo Vệ Thăng Long$/, '') || `Tuyển ${j.title} – ${j.location}`,
    description: j.meta?.description || j.summary || `Tuyển dụng ${j.title} tại ${j.location}. Mức lương ${j.salary}.`,
    alternates: { canonical: `/tuyen-dung/${j.slug}` },
  }
}

function Section({ title, items }: { title: string; items: string[] }) {
  if (!items.length) return null
  return (
    <details open className="group border-b border-outline pb-6 md:border-0">
      <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between text-h3 font-bold md:pointer-events-none">
        <span className="flex items-center gap-3">
          <span className="h-7 w-1.5 rounded-full bg-accent" aria-hidden />
          {title}
        </span>
        <span className="text-2xl text-muted transition-transform group-open:rotate-45 md:hidden" aria-hidden>
          +
        </span>
      </summary>
      <ul className="mt-4 flex flex-col gap-3">
        {items.map((x) => (
          <li key={x} className="flex gap-3 text-body">
            <CircleCheck className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden />
            {x}
          </li>
        ))}
      </ul>
    </details>
  )
}

export default async function JobDetail({ params }: Props) {
  const { slug } = await params
  const [job, jobs, s] = await Promise.all([getJob(slug), getJobs(), getSettings()])
  if (!job) notFound()
  const others = jobs.filter((j) => j.slug !== job.slug).slice(0, 3)

  const chips = [
    { icon: MapPin, label: 'Khu vực', value: job.location },
    { icon: Wallet, label: 'Mức lương', value: job.salary },
    { icon: Users, label: 'Số lượng', value: job.quantity ? `${job.quantity} người` : 'Nhiều' },
    { icon: CalendarDays, label: 'Hạn nộp', value: job.deadline ? formatDate(job.deadline) : 'Đến khi đủ' },
  ]

  const ld = {
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    title: job.title,
    description: [job.summary, ...job.responsibilities, ...job.requirements, ...job.benefits].filter(Boolean).join('. '),
    datePosted: new Date().toISOString().slice(0, 10),
    ...(job.deadline ? { validThrough: job.deadline } : {}),
    employmentType: job.type === 'chinh-thuc' ? 'FULL_TIME' : 'TEMPORARY',
    hiringOrganization: { '@type': 'Organization', name: s.legalName, sameAs: SITE_URL },
    jobLocation: { '@type': 'Place', address: { '@type': 'PostalAddress', addressLocality: job.location, addressCountry: 'VN' } },
    directApply: true,
  }

  return (
    <>
      <PageHero title={job.title} desc={job.summary} image={IMG.recruit} crumbs={[{ href: '/tuyen-dung', label: 'Tuyển dụng' }, { label: job.title }]}>
        <span className="self-start rounded-full bg-accent px-3 py-1 text-label-md font-semibold text-on-accent">{jobTypeLabel(job.type)}</span>
      </PageHero>

      <div className="container-x grid gap-10 py-8 pb-28 md:py-section-md lg:grid-cols-12">
        <div className="flex flex-col gap-8 lg:col-span-7 xl:col-span-8">
          <dl className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {chips.map(({ icon: Ico, label, value }) => (
              <div key={label} className="card flex flex-col gap-1 p-4">
                <dt className="flex items-center gap-1.5 text-label-md text-muted">
                  <Ico className="size-4 text-accent" aria-hidden /> {label}
                </dt>
                <dd className="text-label-lg font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
          <Section title="Mô tả công việc" items={job.responsibilities} />
          <Section title="Yêu cầu" items={job.requirements} />
          <Section title="Quyền lợi" items={job.benefits} />
        </div>
        <aside id="ung-tuyen" className="scroll-mt-24 lg:col-span-5 xl:col-span-4">
          <div className="card p-5 shadow-soft md:p-6 lg:sticky lg:top-28">
            <h2 className="mb-4 text-h3 font-bold">Ứng tuyển nhanh</h2>
            <ApplyForm jobId={job.id} jobTitle={job.title} />
          </div>
        </aside>
      </div>

      {others.length > 0 && (
        <section className="bg-surface-alt py-12">
          <div className="container-x flex flex-col gap-4">
            <h2 className="heading-xl mb-4">Vị trí khác</h2>
            {others.map((j) => (
              <JobCard key={j.slug} j={j} />
            ))}
          </div>
        </section>
      )}
      <MobileApplyBar />
      <JsonLd data={ld} />
    </>
  )
}
