import { Banknote, GraduationCap, HeartPulse, Search, ShieldCheck, TrendingUp, Trophy } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { ApplyForm } from '@/components/forms/ApplyForm'
import { JobCard, PageHero, SectionHeading } from '@/components/ui'
import { getJobs } from '@/lib/data'
import { JOB_TYPES } from '@/lib/constants'
import { IMG } from '@/lib/images'
import { cn } from '@/lib/utils'
import { PAGE_SEO } from '@/content/seo'

export const metadata: Metadata = {
  title: { absolute: PAGE_SEO.careers.title },
  description: PAGE_SEO.careers.description,
  alternates: { canonical: '/tuyen-dung' },
}

const BENEFITS = [
  { icon: Banknote, title: 'Lương cạnh tranh', desc: 'Trả lương đúng hạn, minh bạch' },
  { icon: Trophy, title: 'Thưởng hiệu suất', desc: 'Thưởng lễ tết, tháng 13' },
  { icon: HeartPulse, title: 'BHXH – BHYT đầy đủ', desc: 'Theo quy định pháp luật' },
  { icon: ShieldCheck, title: 'Bảo hiểm tai nạn 24/7', desc: 'An tâm trong mọi ca trực' },
  { icon: GraduationCap, title: 'Đào tạo có chứng chỉ', desc: 'Chuẩn nghiệp vụ Bộ Công an' },
  { icon: TrendingUp, title: 'Lộ trình thăng tiến', desc: 'Lên tổ trưởng, chỉ huy mục tiêu' },
]

const STEPS = ['Nộp hồ sơ online hoặc gọi điện', 'HR gọi lại trong 24 giờ', 'Phỏng vấn & kiểm tra sức khỏe', 'Đào tạo và nhận mục tiêu']

type Props = { searchParams: Promise<{ q?: string; loai?: string; khu?: string }> }

export default async function CareersPage({ searchParams }: Props) {
  const [jobs, sp] = await Promise.all([getJobs(), searchParams])
  const q = (sp.q ?? '').trim().toLowerCase()
  const filtered = jobs.filter(
    (j) =>
      (!sp.loai || j.type === sp.loai) &&
      (!sp.khu || j.location.toLowerCase().includes(sp.khu.toLowerCase())) &&
      (!q || `${j.title} ${j.location}`.toLowerCase().includes(q)),
  )
  const areas = [...new Set(jobs.map((j) => j.location))]

  return (
    <>
      <PageHero
        title="Tuyển dụng bảo vệ tại TP.HCM – Gia nhập Thăng Long"
        desc="Thu nhập ổn định, được đào tạo bài bản và làm việc trong môi trường kỷ luật, chuyên nghiệp."
        image={IMG.recruit}
        crumbs={[{ label: 'Tuyển dụng' }]}
      >
        <a href="#vi-tri" className="btn-primary self-start">
          Xem vị trí đang tuyển
        </a>
      </PageHero>

      <section className="section bg-surface">
        <div className="container-x">
          <SectionHeading eyebrow="Quyền lợi" title="Vì sao nên làm việc tại Thăng Long?" center />
          <div className="grid grid-cols-2 gap-3 md:gap-6 lg:grid-cols-3">
            {BENEFITS.map(({ icon: Ico, title, desc }) => (
              <div key={title} className="card card-hover flex flex-col gap-3 p-4 md:flex-row md:items-center md:p-6">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-md bg-accent-soft text-on-accent-soft md:size-12">
                  <Ico className="size-5 md:size-6" aria-hidden />
                </span>
                <div>
                  <h3 className="text-label-lg font-semibold md:text-title-md">{title}</h3>
                  <p className="text-body-sm text-muted">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="vi-tri" className="section scroll-mt-20 bg-surface-alt">
        <div className="container-x">
          <SectionHeading eyebrow="Đang tuyển" title="Vị trí đang tuyển dụng" />
          <form className="card mb-6 grid gap-3 p-4 md:grid-cols-[1fr_200px_200px_auto] md:p-5" role="search">
            <label className="relative">
              <span className="sr-only">Tìm vị trí</span>
              <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted" aria-hidden />
              <input name="q" defaultValue={sp.q} placeholder="Tìm vị trí, khu vực..." className="field-input pl-10" />
            </label>
            <div className="grid grid-cols-2 gap-3 md:contents">
              <label>
                <span className="sr-only">Khu vực</span>
                <select name="khu" defaultValue={sp.khu ?? ''} className="field-input">
                  <option value="">Tất cả khu vực</option>
                  {areas.map((a) => (
                    <option key={a}>{a}</option>
                  ))}
                </select>
              </label>
              <label>
                <span className="sr-only">Loại hình</span>
                <select name="loai" defaultValue={sp.loai ?? ''} className="field-input">
                  <option value="">Tất cả loại hình</option>
                  {JOB_TYPES.map((t) => (
                    <option key={t.value} value={t.value}>
                      {t.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <button type="submit" className="btn-navy">
              Lọc
            </button>
          </form>

          {filtered.length ? (
            <div className="flex flex-col gap-4">
              {filtered.map((j) => (
                <JobCard key={j.slug} j={j} />
              ))}
            </div>
          ) : (
            <p className={cn('card p-8 text-center text-muted')}>
              {jobs.length ? 'Không có vị trí phù hợp bộ lọc. ' : 'Hiện chưa có vị trí đang tuyển. '}
              Bạn vẫn có thể <a href="#dang-ky" className="font-semibold text-primary underline">đăng ký nhận việc</a> bên dưới.
            </p>
          )}
        </div>
      </section>

      <section className="section bg-surface">
        <div className="container-x grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading eyebrow="Quy trình" title="Quy trình tuyển dụng" />
            <ol className="flex flex-col gap-5">
              {STEPS.map((st, i) => (
                <li key={st} className="flex items-center gap-4">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-accent text-title-md font-bold text-on-accent">{i + 1}</span>
                  <span className="text-title-md font-semibold">{st}</span>
                </li>
              ))}
            </ol>
            <p className="mt-8 text-body text-muted">
              Cần hỏi thêm? Xem <Link href="/lien-he" className="font-semibold text-primary underline">thông tin liên hệ</Link>.
            </p>
          </div>
          <div id="dang-ky" className="card scroll-mt-24 p-5 shadow-soft md:p-8">
            <h2 className="mb-1 text-h3 font-bold">Đăng ký nhận việc</h2>
            <p className="mb-5 text-body-sm text-muted">Chưa thấy vị trí phù hợp? Để lại thông tin, chúng tôi sẽ liên hệ khi có việc gần bạn.</p>
            <ApplyForm compact />
          </div>
        </div>
      </section>
    </>
  )
}
