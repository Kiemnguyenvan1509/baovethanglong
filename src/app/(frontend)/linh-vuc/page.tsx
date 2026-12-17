import { ArrowRight } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { Icon } from '@/components/Icon'
import { CtaBand, PageHero } from '@/components/ui'
import { PAGE_SEO } from '@/content/seo'
import { getIndustries, getSettings } from '@/lib/data'
import { IMG } from '@/lib/images'

/* eslint-disable @next/next/no-img-element */

export const revalidate = 300

export const metadata: Metadata = {
  title: { absolute: PAGE_SEO.industries.title },
  description: PAGE_SEO.industries.description,
  alternates: { canonical: '/linh-vuc' },
}

export default async function IndustriesPage() {
  const [items, s] = await Promise.all([getIndustries(), getSettings()])
  return (
    <>
      <PageHero
        title="Giải pháp bảo vệ theo từng lĩnh vực"
        desc="Mỗi loại hình mục tiêu có rủi ro riêng – chúng tôi xây dựng phương án bảo vệ chuyên biệt sau khi khảo sát thực tế."
        image={IMG.hero}
        crumbs={[{ label: 'Lĩnh vực' }]}
      />
      <section className="section bg-surface-alt">
        <div className="container-x grid gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-4">
          {items.map((d, i) => (
            <Link key={d.slug} href={`/linh-vuc/${d.slug}`} className="card card-hover group flex flex-col overflow-hidden">
              <div className="h-40 overflow-hidden">
                <img src={d.image} alt={d.title} loading={i < 2 ? "eager" : "lazy"} className="size-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <div className="flex flex-1 flex-col gap-2 p-5">
                <span className="flex size-10 items-center justify-center rounded-md bg-primary text-accent">
                  <Icon name={d.icon} className="size-5" />
                </span>
                <h2 className="text-title-md font-semibold">{d.title}</h2>
                <p className="line-clamp-3 text-body-sm text-muted">{d.intro}</p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-label-lg font-semibold text-accent">
                  Xem giải pháp <ArrowRight className="size-4" aria-hidden />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <CtaBand hotline={s.hotlines[0]} zalo={s.zaloPhone} />
    </>
  )
}
