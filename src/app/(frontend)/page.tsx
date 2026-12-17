import {
  ArrowRight,
  Award,
  Clock,
  FileBadge,
  Lock,
  Phone,
  Quote,
  Radar,
  ShieldCheck,
  ShieldPlus,
  Star,
  Umbrella,
  Users,
  Zap,
  ZoomIn,
} from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { PAGE_SEO } from '@/content/seo'
import { QuickQuoteForm } from '@/components/forms/QuickQuoteForm'
import { CtaBand, PostCard, ProjectCard, SectionHeading, ServiceCard } from '@/components/ui'
import { getClients, getFeaturedProjects, getPosts, getServices, getSettings, getTestimonials } from '@/lib/data'
import { IMG } from '@/lib/images'
import { formatPhone, telHref } from '@/lib/utils'

/* eslint-disable @next/next/no-img-element */

export const revalidate = 300

export const metadata: Metadata = {
  title: { absolute: PAGE_SEO.home.title },
  description: PAGE_SEO.home.description,
  alternates: { canonical: '/' },
}

const COMMITMENTS = [
  { icon: Zap, title: 'Có mặt trong 15 phút', desc: 'Đội phản ứng nhanh TP.HCM' },
  { icon: Clock, title: 'Phục vụ 24/7 kể cả ngày lễ', desc: 'Trực chỉ huy liên tục 365 ngày' },
  { icon: Users, title: 'Bàn giao nhân sự 24–48h', desc: 'Triển khai mục tiêu thần tốc' },
  { icon: Lock, title: 'Bảo mật thông tin tuyệt đối', desc: 'Cam kết NDA mọi hợp đồng' },
]

const REASONS = [
  { icon: FileBadge, title: 'Đủ điều kiện an ninh trật tự', desc: 'Được Công an cấp Giấy chứng nhận đủ điều kiện ANTT, hoạt động hợp pháp.' },
  { icon: ShieldPlus, title: 'Đào tạo bài bản – chuẩn nghiệp vụ', desc: '100% nhân sự được huấn luyện và cấp chứng chỉ trước khi nhận mục tiêu.' },
  { icon: Umbrella, title: 'Bảo hiểm trách nhiệm nghề nghiệp', desc: 'An tâm tuyệt đối với cam kết bồi thường minh bạch trong hợp đồng.' },
  { icon: Radar, title: 'Giám sát & kiểm tra đột xuất 24/7', desc: 'Tổ cơ động tuần tra, kiểm tra ca trực và báo cáo định kỳ cho khách hàng.' },
]

const PROCESS = ['Tiếp nhận yêu cầu', 'Khảo sát miễn phí', 'Đề xuất phương án & báo giá', 'Triển khai & giám sát']
const PROCESS_DESC = [
  'Hotline, Zalo hoặc form – phản hồi trong 30 phút.',
  'Chuyên viên đến tận nơi đánh giá rủi ro mục tiêu.',
  'Phương án bố trí chốt, ca trực và chi phí minh bạch.',
  'Bàn giao nhân sự 24–48h, giám sát và báo cáo định kỳ.',
]

const LICENSE_ICONS = [ShieldCheck, FileBadge, Umbrella, Award]

export default async function HomePage() {
  const [s, services, projects, posts, testimonials, clients] = await Promise.all([
    getSettings(),
    getServices(),
    getFeaturedProjects(),
    getPosts({ limit: 3 }),
    getTestimonials(),
    getClients(),
  ])
  const hotline = s.hotlines[0]

  return (
    <>
      {/* HERO – ảnh bìa fanpage (2 bảo vệ Thăng Long) */}
      <section className="relative overflow-hidden bg-primary text-on-primary">
        {/* Mobile: ảnh cắt sát 2 bảo vệ */}
        <img
          src="/images/hero-guards-mobile.webp"
          alt="Đội ngũ bảo vệ Thăng Long Security trong đồng phục"
          fetchPriority="high"
          className="h-72 w-full object-cover object-top md:hidden"
        />
        {/* Tablet/desktop: ảnh nửa phải, chuyển dần sang nền đen */}
        <img
          src="/images/hero-guards.webp"
          alt="Đội ngũ bảo vệ Thăng Long Security trước tòa nhà văn phòng"
          fetchPriority="high"
          className="absolute inset-y-0 right-0 hidden h-full w-[68%] object-cover object-[65%_15%] md:block lg:w-[60%]"
        />
        <div className="absolute inset-0 hidden bg-gradient-to-r from-primary from-35% via-primary/75 via-55% to-primary/0 md:block" aria-hidden />
        <div className="absolute inset-x-0 bottom-0 hidden h-40 bg-gradient-to-t from-primary/90 to-transparent md:block" aria-hidden />
        <div className="glow-red absolute inset-0 hidden opacity-70 md:block" aria-hidden />
        <div className="absolute inset-x-0 top-60 h-12 bg-gradient-to-b from-transparent to-primary md:hidden" aria-hidden />
        <div className="slash-red absolute bottom-0 left-0 hidden h-1.5 w-64 md:block" aria-hidden />
        <div className="container-x relative z-10 pt-6 pb-10 md:pt-20 md:pb-36 lg:pt-24 lg:pb-40">
          <div className="flex max-w-xl flex-col items-start gap-4 md:gap-6 lg:max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/60 bg-primary-container/90 px-3 py-1.5 backdrop-blur-sm md:px-4 md:py-2">
              <ShieldCheck className="size-4 shrink-0 text-accent" aria-hidden />
              <span className="text-body-sm text-accent md:text-label-md md:font-semibold">
                <span className="md:hidden">Đủ điều kiện ANTT · {s.licenseNumber}</span>
                <span className="hidden md:inline">Giấy chứng nhận đủ điều kiện ANTT số {s.licenseNumber}</span>
              </span>
            </span>
            <h1 className="flex flex-col gap-2 md:gap-3">
              <span className="text-label-lg font-bold tracking-wide text-accent uppercase md:text-title-md">Dịch vụ bảo vệ chuyên nghiệp tại TP.HCM</span>
              <span className="text-display-m font-bold md:text-[48px] md:leading-[56px] lg:text-display">Lá chắn vững chắc cho doanh nghiệp của bạn</span>
            </h1>
            <p className="max-w-prose text-body text-on-dark-muted md:text-body-lg">
              Dịch vụ bảo vệ chuyên nghiệp tại TP.HCM – hơn 15 năm kinh nghiệm, 2.000+ nhân sự được đào tạo bài bản.
            </p>
            <p className="border-l-2 border-accent pl-3 text-body-sm font-semibold text-white/90 md:text-body">{s.tagline}</p>
            <div className="flex w-full flex-col gap-3 pt-2 sm:w-auto sm:flex-row sm:gap-4">
              <Link href="/bao-gia" className="btn-primary">
                Nhận báo giá miễn phí <ArrowRight className="size-4" aria-hidden />
              </Link>
              <a href={telHref(hotline)} className="btn-outline-light">
                <Phone className="size-4 text-accent" aria-hidden />
                <span className="tabular-nums">Gọi ngay {formatPhone(hotline)}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CAM KẾT (đè lên mép dưới hero từ tablet trở lên) */}
      <section aria-label="Cam kết dịch vụ" className="relative z-20 container-x md:-mt-16">
        <div className="card mt-6 grid grid-cols-2 divide-outline shadow-xl md:mt-0 lg:grid-cols-4 lg:divide-x">
          {COMMITMENTS.map(({ icon: Ico, title, desc }, i) => (
            <div
              key={title}
              className={`flex flex-col items-start gap-3 p-4 md:flex-row md:items-center md:gap-4 md:p-6 ${i < 2 ? 'border-b border-outline lg:border-b-0' : ''} ${i % 2 === 0 ? 'border-r border-outline lg:border-r-0' : ''}`}
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-md bg-primary text-accent md:size-12">
                <Ico className="size-5 md:size-6" aria-hidden />
              </span>
              <div>
                <p className="text-label-lg font-semibold md:text-title-md">{title}</p>
                <p className="hidden text-body-sm text-muted md:block">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* BÁO GIÁ NHANH */}
      <section id="bao-gia-nhanh" className="scroll-mt-24 py-10 md:py-section-md">
        <div className="container-x grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="hidden flex-col gap-5 lg:col-span-5 lg:flex">
            <span className="eyebrow">Khảo sát miễn phí</span>
            <h2 className="heading-xl">Nhận phương án bảo vệ phù hợp trong {s.responseTime}</h2>
            <p className="text-body-lg text-muted">
              Để lại họ tên và số điện thoại – chuyên viên an ninh sẽ gọi lại, khảo sát tận nơi và gửi báo giá chi tiết hoàn toàn miễn phí.
            </p>
            <ul className="flex flex-col gap-3 text-body">
              {['Không ràng buộc hợp đồng khi khảo sát', 'Bàn giao nhân sự chỉ sau 24–48h', 'Bảo hiểm trách nhiệm nghề nghiệp đầy đủ'].map((t) => (
                <li key={t} className="flex items-center gap-3">
                  <span className="flex size-6 items-center justify-center rounded-full bg-accent text-white">
                    <ShieldCheck className="size-3.5" aria-hidden />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-7">
            <div className="card mx-auto max-w-2xl border-t-4 border-t-accent p-5 shadow-soft md:p-8">
              <QuickQuoteForm />
            </div>
          </div>
        </div>
      </section>

      {/* DỊCH VỤ */}
      <section id="dich-vu" className="section bg-surface-alt">
        <div className="container-x">
          <SectionHeading
            eyebrow="Dịch vụ của chúng tôi"
            title="Giải pháp an ninh toàn diện"
            desc="Quy trình bảo vệ chuẩn hóa cho từng loại hình doanh nghiệp, kết hợp nhân sự tinh nhuệ và thiết bị giám sát hiện đại."
          />
          <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 md:mx-0 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 lg:grid-cols-3">
            {services.map((sv) => (
              <div key={sv.slug} className="w-[82%] shrink-0 snap-start md:w-auto">
                <ServiceCard s={sv} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SỐ LIỆU */}
      <section className="stats-pattern relative border-y border-outline-dark bg-primary py-12 text-on-primary md:py-section-md">
        <div className="container-x grid grid-cols-2 gap-8 text-center lg:grid-cols-4">
          {s.stats.map((st) => (
            <div key={st.label} className="flex flex-col items-center gap-1 md:gap-2">
              <span className="text-[40px] leading-[48px] font-bold text-accent tabular-nums md:text-display">{st.value}</span>
              <span className="text-body-sm font-semibold md:text-title-md">{st.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* VÌ SAO CHỌN */}
      <section id="gioi-thieu" className="section bg-surface">
        <div className="container-x grid items-center gap-12 lg:grid-cols-12">
          <div className="relative lg:col-span-5">
            <div className="overflow-hidden rounded-lg border border-outline shadow-xl">
              <img src={IMG.commander} alt="Chỉ huy trưởng Bảo Vệ Thăng Long" loading="lazy" className="h-72 w-full object-cover md:h-[460px] lg:h-[540px]" />
            </div>
            <div className="absolute right-4 -bottom-6 flex items-center gap-3 rounded-lg border-2 border-accent bg-primary px-5 py-3 text-on-primary shadow-xl md:right-6 md:px-6 md:py-4">
              <Award className="size-7 shrink-0 text-accent" aria-hidden />
              <div>
                <p className="text-title-lg font-semibold text-accent">ISO 9001</p>
                <p className="text-body-sm text-on-dark-muted">Quản lý chất lượng chuẩn quốc tế</p>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-6 pt-6 lg:col-span-7 lg:pt-0">
            <div className="flex flex-col items-start gap-3">
              <span className="eyebrow">Vì sao chọn Thăng Long</span>
              <h2 className="heading-xl">Chuẩn mực kỷ luật, đồng hành bền vững cùng doanh nghiệp</h2>
              <p className="border-l-2 border-accent pl-4 text-title-md font-semibold text-primary">{s.tagline}</p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2">
              {REASONS.map(({ icon: Ico, title, desc }) => (
                <div key={title} className="flex flex-col gap-3">
                  <span className="flex size-11 items-center justify-center rounded-md bg-accent-soft text-on-accent-soft">
                    <Ico className="size-5" aria-hidden />
                  </span>
                  <h3 className="text-title-md font-semibold">{title}</h3>
                  <p className="text-body text-muted">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* QUY TRÌNH */}
      <section className="section border-y border-outline bg-surface-alt">
        <div className="container-x">
          <SectionHeading eyebrow="Quy trình" title="Quy trình làm việc" center />
          <ol className="relative grid gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            <span className="absolute top-7 right-[12%] left-[12%] hidden h-0.5 bg-accent/40 lg:block" aria-hidden />
            {PROCESS.map((p, i) => (
              <li key={p} className="relative flex gap-4 lg:flex-col lg:items-center lg:text-center">
                {i < PROCESS.length - 1 && <span className="absolute top-14 bottom-[-2rem] left-7 w-0.5 bg-accent/40 md:hidden" aria-hidden />}
                <span className="relative z-10 flex size-14 shrink-0 items-center justify-center rounded-full border-4 border-surface-alt bg-accent text-title-lg font-bold text-on-accent shadow-md">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="flex flex-col gap-1 pt-2 lg:pt-0">
                  <h3 className="text-title-md font-semibold">{p}</h3>
                  <p className="text-body-sm text-muted">{PROCESS_DESC[i]}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* DỰ ÁN */}
      <section id="du-an" className="section bg-surface">
        <div className="container-x">
          <SectionHeading
            eyebrow="Dự án"
            title="Dự án tiêu biểu"
            action={
              <Link href="/du-an" className="btn-outline hidden md:inline-flex">
                Xem tất cả dự án <ArrowRight className="size-4" aria-hidden />
              </Link>
            }
          />
          <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0">
            {projects.map((p) => (
              <div key={p.slug} className="w-[85%] shrink-0 snap-start md:w-auto">
                <ProjectCard p={p} />
              </div>
            ))}
          </div>
          <Link href="/du-an" className="btn-outline mt-6 w-full md:hidden">
            Xem tất cả dự án
          </Link>
        </div>
      </section>

      {/* KHÁCH HÀNG (chỉ hiển thị khi đã có logo được phép công bố) */}
      {clients.length > 0 && (
        <section className="border-y border-outline bg-surface-alt py-10 md:py-section-md">
          <div className="container-x">
            <p className="mb-8 text-center text-title-md font-semibold text-muted">Khách hàng tin tưởng chúng tôi</p>
            <div className="grid grid-cols-3 items-center gap-6 md:grid-cols-6">
              {clients.map((c) =>
                c.logo ? (
                  <img key={c.name} src={c.logo} alt={c.name} loading="lazy" className="mx-auto h-12 w-auto object-contain opacity-60 grayscale transition hover:opacity-100 hover:grayscale-0" />
                ) : (
                  <span key={c.name} className="text-center text-label-lg font-semibold text-muted">
                    {c.name}
                  </span>
                ),
              )}
            </div>
          </div>
        </section>
      )}

      {/* NHẬN XÉT */}
      {testimonials.length > 0 && (
        <section className="section bg-surface">
          <div className="container-x">
            <SectionHeading eyebrow="Khách hàng nói gì" title="Khách hàng nói gì về Bảo Vệ Thăng Long" />
            <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0">
              {testimonials.slice(0, 3).map((t) => (
                <figure key={t.name} className="card flex w-[85%] shrink-0 snap-start flex-col justify-between gap-6 p-6 md:w-auto md:p-8">
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between">
                      <div className="flex gap-1 text-accent" aria-label={`${t.rating} trên 5 sao`}>
                        {Array.from({ length: t.rating }).map((_, i) => (
                          <Star key={i} className="size-4 fill-current" aria-hidden />
                        ))}
                      </div>
                      <Quote className="size-8 text-accent/30" aria-hidden />
                    </div>
                    <blockquote className="text-body text-on-surface">“{t.content}”</blockquote>
                  </div>
                  <figcaption className="flex items-center gap-3 border-t border-outline pt-4">
                    {t.avatar && <img src={t.avatar} alt={t.name} loading="lazy" className="size-12 rounded-full object-cover" />}
                    <div>
                      <p className="text-label-lg font-semibold">{t.name}</p>
                      <p className="text-body-sm text-muted">
                        {[t.position, t.company].filter(Boolean).join(' · ')}
                      </p>
                    </div>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* PHÁP LÝ */}
      <section className="section border-y border-outline bg-surface-alt">
        <div className="container-x">
          <SectionHeading eyebrow="Minh bạch" title="Pháp lý & chứng nhận" center />
          <div className="grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4">
            {s.licenses.map((l, i) => {
              const Ico = LICENSE_ICONS[i % LICENSE_ICONS.length]
              const inner = (
                <>
                  <div className="relative flex aspect-[3/4] items-center justify-center overflow-hidden rounded-md border border-outline bg-surface-alt">
                    {l.image ? (
                      <img src={l.image} alt={l.title} loading="lazy" className="size-full object-cover" />
                    ) : (
                      <Ico className="size-10 text-primary" aria-hidden />
                    )}
                    {l.image && (
                      <span className="absolute top-2 right-2 flex size-8 items-center justify-center rounded-full bg-primary/80 text-on-primary">
                        <ZoomIn className="size-4" aria-hidden />
                      </span>
                    )}
                  </div>
                  <h3 className="mt-3 text-center text-label-lg font-semibold md:text-title-md">{l.title}</h3>
                  {l.description && <p className="text-center text-body-sm text-muted">{l.description}</p>}
                </>
              )
              return l.image ? (
                <a key={l.title} href={l.image} target="_blank" rel="noopener noreferrer" className="card card-hover p-3 md:p-4">
                  {inner}
                </a>
              ) : (
                <div key={l.title} className="card p-3 md:p-4">
                  {inner}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* TIN TỨC */}
      {posts.docs.length > 0 && (
        <section id="tin-tuc" className="section bg-surface">
          <div className="container-x">
            <SectionHeading
              eyebrow="Tin tức"
              title="Tin tức mới nhất"
              action={
                <Link href="/tin-tuc" className="inline-flex items-center gap-1.5 text-label-lg font-semibold text-primary hover:text-accent">
                  Xem tất cả tin tức <ArrowRight className="size-4" aria-hidden />
                </Link>
              }
            />
            <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0">
              {posts.docs.slice(0, 3).map((p) => (
                <div key={p.slug} className="w-[85%] shrink-0 snap-start md:w-auto">
                  <PostCard p={p} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand hotline={hotline} zalo={s.zaloPhone} />
    </>
  )
}
