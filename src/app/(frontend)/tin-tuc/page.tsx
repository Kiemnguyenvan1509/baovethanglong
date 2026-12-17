import { CalendarDays, Phone } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHero, Pagination, PostCard } from '@/components/ui'
import { getCategories, getPosts, getSettings } from '@/lib/data'
import { IMG } from '@/lib/images'
import { cn, formatDate, formatPhone, telHref } from '@/lib/utils'

/* eslint-disable @next/next/no-img-element */

export const metadata: Metadata = {
  title: 'Tin tức & Kiến thức an ninh',
  description: 'Tin tức hoạt động, kiến thức an ninh – bảo vệ và thông tin tuyển dụng từ Bảo Vệ Thăng Long.',
  alternates: { canonical: '/tin-tuc' },
}

type Props = { searchParams: Promise<{ danh_muc?: string; trang?: string }> }

export default async function NewsPage({ searchParams }: Props) {
  const sp = await searchParams
  const page = Math.max(1, Number(sp.trang) || 1)
  const [{ docs, totalPages }, cats, s] = await Promise.all([
    getPosts({ category: sp.danh_muc, page, limit: 10 }),
    getCategories(),
    getSettings(),
  ])
  const showFeatured = page === 1 && !sp.danh_muc && docs.length > 0
  const featured = showFeatured ? docs[0] : undefined
  const rest = showFeatured ? docs.slice(1) : docs
  const tabs = [{ slug: undefined as string | undefined, title: 'Tất cả' }, ...cats]

  return (
    <>
      <PageHero title="Tin tức & Kiến thức" desc="Cập nhật hoạt động công ty, kiến thức an ninh và thông tin tuyển dụng." image={IMG.partner} crumbs={[{ label: 'Tin tức' }]} />
      <section className="section bg-surface">
        <div className="container-x">
          <nav aria-label="Danh mục" className="no-scrollbar -mx-4 mb-8 flex gap-2 overflow-x-auto px-4 md:mx-0 md:px-0">
            {tabs.map((t) => (
              <Link
                key={t.title}
                href={t.slug ? `/tin-tuc?danh_muc=${t.slug}` : '/tin-tuc'}
                aria-current={sp.danh_muc === t.slug ? 'page' : undefined}
                className={cn(
                  'inline-flex min-h-11 shrink-0 items-center rounded-full border px-5 text-label-lg font-semibold whitespace-nowrap',
                  sp.danh_muc === t.slug ? 'border-primary bg-primary text-on-primary' : 'border-outline bg-surface hover:border-primary',
                )}
              >
                {t.title}
              </Link>
            ))}
          </nav>

          {featured && (
            <Link href={`/tin-tuc/${featured.slug}`} className="card card-hover group mb-10 grid overflow-hidden lg:grid-cols-2">
              <img src={featured.image} alt={featured.title} className="h-56 w-full object-cover md:h-80 lg:h-full" />
              <div className="flex flex-col justify-center gap-4 p-6 md:p-10">
                <div className="flex items-center gap-3 text-label-md">
                  <span className="rounded-full bg-accent px-3 py-1 font-semibold text-on-accent">Nổi bật</span>
                  {featured.category && <span className="font-semibold text-primary">{featured.category.title}</span>}
                </div>
                <h2 className="text-h3 font-bold group-hover:text-primary md:text-h2">{featured.title}</h2>
                {featured.excerpt && <p className="text-body text-muted">{featured.excerpt}</p>}
                <span className="inline-flex items-center gap-2 text-body-sm text-muted">
                  <CalendarDays className="size-4" aria-hidden /> {formatDate(featured.publishedAt)} · {featured.readingTime ?? 3} phút đọc
                </span>
              </div>
            </Link>
          )}

          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              {rest.length ? (
                <div className="grid gap-6 sm:grid-cols-2">
                  {rest.map((p) => (
                    <PostCard key={p.slug} p={p} />
                  ))}
                </div>
              ) : (
                !featured && <p className="card p-10 text-center text-muted">Chưa có bài viết trong mục này.</p>
              )}
              <Pagination page={page} totalPages={totalPages} base={sp.danh_muc ? `/tin-tuc?danh_muc=${sp.danh_muc}` : '/tin-tuc'} />
            </div>
            <aside className="flex flex-col gap-6 lg:col-span-4">
              <div className="rounded-lg bg-primary p-6 text-on-primary">
                <h2 className="text-title-lg font-semibold">Cần tư vấn phương án bảo vệ?</h2>
                <p className="mt-2 text-body-sm text-on-dark-muted">Khảo sát & báo giá miễn phí trong {s.responseTime}.</p>
                <div className="mt-5 flex flex-col gap-3">
                  <Link href="/bao-gia" className="btn-primary">
                    Nhận báo giá
                  </Link>
                  <a href={telHref(s.hotlines[0])} className="btn-outline-light">
                    <Phone className="size-4 text-accent" aria-hidden /> {formatPhone(s.hotlines[0])}
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  )
}
