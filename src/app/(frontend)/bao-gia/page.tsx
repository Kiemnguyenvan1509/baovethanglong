import { Award, Clock, Phone, ShieldCheck, Sparkles, Zap } from 'lucide-react'
import type { Metadata } from 'next'
import { QuoteWizard } from '@/components/forms/QuoteWizard'
import { getServices, getSettings } from '@/lib/data'
import { formatPhone, telHref } from '@/lib/utils'
import { PAGE_SEO } from '@/content/seo'

export const metadata: Metadata = {
  title: { absolute: PAGE_SEO.quote.title },
  description: PAGE_SEO.quote.description,
  alternates: { canonical: '/bao-gia' },
}

export const revalidate = 300

type Props = { searchParams: Promise<{ 'dich-vu'?: string }> }

export default async function QuotePage({ searchParams }: Props) {
  const [services, s, sp] = await Promise.all([getServices(), getSettings(), searchParams])
  const initial = services.some((x) => x.slug === sp['dich-vu']) ? sp['dich-vu'] : undefined
  const hotline = s.hotlines[0]

  return (
    <section className="bg-surface-alt">
      <div className="container-x grid gap-6 py-6 md:py-12 lg:grid-cols-12 lg:gap-10 lg:py-16">
        {/* Panel thông tin */}
        <aside className="rounded-lg bg-primary p-5 text-on-primary md:p-8 lg:col-span-5 lg:self-start xl:col-span-4">
          <h1 className="text-h1-m font-bold md:text-h1">
            Nhận báo giá miễn phí trong <span className="text-accent">{s.responseTime}</span>
          </h1>
          <ul className="mt-6 hidden flex-col gap-4 md:flex">
            {[
              [Sparkles, 'Khảo sát tận nơi miễn phí, không ràng buộc'],
              [Zap, 'Phương án riêng cho từng mục tiêu'],
              [Clock, 'Bàn giao nhân sự chỉ sau 24–48h'],
            ].map(([Ico, t]) => {
              const I = Ico as typeof Sparkles
              return (
                <li key={t as string} className="flex items-center gap-3 text-body">
                  <span className="flex size-10 items-center justify-center rounded-md bg-primary-container text-accent">
                    <I className="size-5" aria-hidden />
                  </span>
                  {t as string}
                </li>
              )
            })}
          </ul>
          <a href={telHref(hotline)} className="mt-6 hidden items-center gap-4 rounded-lg border border-outline-dark bg-primary-container p-4 md:flex">
            <span className="flex size-12 items-center justify-center rounded-full bg-accent text-on-accent">
              <Phone className="size-5" aria-hidden />
            </span>
            <span>
              <span className="block text-body-sm text-on-dark-muted">Cần gấp? Gọi ngay 24/7</span>
              <span className="text-h3 font-bold tabular-nums">{formatPhone(hotline)}</span>
            </span>
          </a>
          <div className="mt-5 flex flex-wrap gap-2 md:mt-8">
            {[
              [ShieldCheck, `Đủ điều kiện ANTT`],
              [Award, 'ISO 9001'],
              [Clock, '15+ năm'],
            ].map(([Ico, t]) => {
              const I = Ico as typeof Sparkles
              return (
                <span key={t as string} className="inline-flex items-center gap-1.5 rounded-full border border-accent/50 px-3 py-1.5 text-label-md text-accent">
                  <I className="size-3.5" aria-hidden /> {t as string}
                </span>
              )
            })}
          </div>
        </aside>

        <div className="lg:col-span-7 xl:col-span-8">
          <QuoteWizard
            services={services.map(({ slug, title, icon, shortDescription }) => ({ slug, title, icon, shortDescription }))}
            initialService={initial}
            zalo={s.zaloPhone}
          />
        </div>
      </div>
    </section>
  )
}
