import type { Metadata } from 'next'
import Link from 'next/link'
import { CtaBand, PageHero, ProjectCard } from '@/components/ui'
import { getProjects, getSettings } from '@/lib/data'
import { PROJECT_CATEGORIES } from '@/lib/constants'
import { IMG } from '@/lib/images'
import { cn } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Dự án tiêu biểu',
  description: 'Các dự án bảo vệ nhà máy, tòa nhà, sự kiện, ngân hàng, khách sạn tiêu biểu của Bảo Vệ Thăng Long.',
  alternates: { canonical: '/du-an' },
}

type Props = { searchParams: Promise<{ loai?: string }> }

export default async function ProjectsPage({ searchParams }: Props) {
  const [projects, s, sp] = await Promise.all([getProjects(), getSettings(), searchParams])
  const active = PROJECT_CATEGORIES.some((c) => c.value === sp.loai) ? sp.loai : undefined
  const list = active ? projects.filter((p) => p.category === active) : projects
  const tabs = [{ value: undefined, label: 'Tất cả' }, ...PROJECT_CATEGORIES]

  return (
    <>
      <PageHero
        title="Dự án tiêu biểu"
        desc="Những mục tiêu chúng tôi đang và đã bảo vệ – minh chứng cho sự tin tưởng của khách hàng."
        image={IMG.secc}
        crumbs={[{ label: 'Dự án' }]}
      />
      <section className="section bg-surface-alt">
        <div className="container-x">
          <nav aria-label="Lọc theo loại hình" className="no-scrollbar -mx-4 mb-8 flex gap-2 overflow-x-auto px-4 md:mx-0 md:flex-wrap md:px-0">
            {tabs.map((t) => (
              <Link
                key={t.label}
                href={t.value ? `/du-an?loai=${t.value}` : '/du-an'}
                scroll={false}
                aria-current={active === t.value ? 'page' : undefined}
                className={cn(
                  'inline-flex min-h-11 shrink-0 items-center rounded-full border px-5 text-label-lg font-semibold whitespace-nowrap',
                  active === t.value ? 'border-primary bg-primary text-on-primary' : 'border-outline bg-surface text-on-surface hover:border-primary',
                )}
              >
                {t.label}
              </Link>
            ))}
          </nav>
          {list.length ? (
            <div className="grid gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-3">
              {list.map((p, i) => (
                <ProjectCard key={p.slug} p={p} tall={i % 5 === 0} />
              ))}
            </div>
          ) : (
            <p className="card p-10 text-center text-muted">Chưa có dự án trong mục này.</p>
          )}
        </div>
      </section>
      <CtaBand hotline={s.hotlines[0]} zalo={s.zaloPhone} />
    </>
  )
}
