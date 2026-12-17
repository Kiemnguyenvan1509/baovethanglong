import type { Metadata } from 'next'
import { CtaBand, PageHero, SectionHeading, ServiceCard } from '@/components/ui'
import Link from 'next/link'
import { getIndustries, getServices, getSettings } from '@/lib/data'
import { IMG } from '@/lib/images'
import { PAGE_SEO } from '@/content/seo'

export const revalidate = 300

export const metadata: Metadata = {
  title: { absolute: PAGE_SEO.services.title },
  description: PAGE_SEO.services.description,
  alternates: { canonical: '/dich-vu' },
}

export default async function ServicesPage() {
  const [services, s, industries] = await Promise.all([getServices(), getSettings(), getIndustries()])
  return (
    <>
      <PageHero
        title="Dịch vụ bảo vệ trọn gói tại TP.HCM"
        desc="6 nhóm dịch vụ bảo vệ chuyên nghiệp, phương án riêng cho từng mục tiêu sau khi khảo sát thực tế."
        image={IMG.fixedSite}
        crumbs={[{ label: 'Dịch vụ' }]}
      />
      <section className="section bg-surface-alt">
        <div className="container-x grid gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-3">
          {services.map((sv, i) => (
            <ServiceCard key={sv.slug} s={sv} eager={i < 2} />
          ))}
        </div>
      </section>
      <section className="section bg-surface">
        <div className="container-x">
          <SectionHeading eyebrow="Theo lĩnh vực" title="Chúng tôi bảo vệ" center />
          <div className="flex flex-wrap justify-center gap-3">
            {industries.map((i) => (
              <Link
                key={i.slug}
                href={`/linh-vuc/${i.slug}`}
                className="rounded-full border border-outline bg-surface-alt px-5 py-2.5 text-label-lg font-semibold text-primary hover:border-accent hover:text-accent"
              >
                {i.navLabel}
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CtaBand hotline={s.hotlines[0]} zalo={s.zaloPhone} />
    </>
  )
}
