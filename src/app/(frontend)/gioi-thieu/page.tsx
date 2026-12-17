import { Award, Download, Eye, FileBadge, Gem, HeartPulse, ShieldCheck, Target, Umbrella } from 'lucide-react'
import type { Metadata } from 'next'
import { CtaBand, PageHero, SectionHeading } from '@/components/ui'
import { getSettings } from '@/lib/data'
import { IMG } from '@/lib/images'

/* eslint-disable @next/next/no-img-element */

export const metadata: Metadata = {
  title: 'Giới thiệu',
  description: 'Bảo Vệ Thăng Long – hơn 15 năm xây dựng niềm tin, 2.000+ nhân sự, được Công an cấp Giấy chứng nhận đủ điều kiện ANTT.',
  alternates: { canonical: '/gioi-thieu' },
}

export const revalidate = 300

const VALUES = [
  { icon: Target, title: 'Sứ mệnh', text: 'Mang lại sự an tâm tuyệt đối cho khách hàng bằng đội ngũ bảo vệ kỷ luật, tận tâm và chuyên nghiệp.' },
  { icon: Eye, title: 'Tầm nhìn', text: 'Trở thành thương hiệu bảo vệ – vệ sĩ hàng đầu khu vực phía Nam về chất lượng và uy tín.' },
  { icon: Gem, title: 'Giá trị cốt lõi', text: 'Chuyên nghiệp – Kinh nghiệm – Tận tâm. Phương châm: “An toàn của bạn – Danh dự của chúng tôi”.', highlight: true },
]

// ⚠️ Mốc thời gian mẫu – cần doanh nghiệp xác nhận năm thực tế
const MILESTONES = [
  { year: 'Khởi đầu', text: 'Thành lập công ty, những mục tiêu đầu tiên tại TP.HCM' },
  { year: '2023', text: 'Được Công an TP.HCM cấp Giấy chứng nhận đủ điều kiện ANTT số 109/GCN-C01' },
  { year: '+10 năm', text: 'Áp dụng hệ thống quản lý chất lượng ISO 9001' },
  { year: 'Hiện nay', text: 'Hơn 2.000 nhân sự, phục vụ hàng nghìn khách hàng' },
]

const LEGAL_ICONS = [ShieldCheck, FileBadge, Umbrella, Award]

export default async function AboutPage() {
  const s = await getSettings()
  return (
    <>
      <PageHero
        title="Hơn 15 năm xây dựng niềm tin"
        desc={`${s.legalName} – đơn vị dịch vụ bảo vệ đủ điều kiện an ninh trật tự, đồng hành cùng hàng nghìn doanh nghiệp.`}
        image={IMG.training}
        crumbs={[{ label: 'Giới thiệu' }]}
      />

      <section className="section">
        <div className="container-x grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="grid grid-cols-2 gap-3 md:gap-4">
            <img src={IMG.commander} alt="Chỉ huy trưởng Bảo Vệ Thăng Long" className="col-span-2 h-60 w-full rounded-lg object-cover md:col-span-1 md:row-span-2 md:h-full" />
            <img src={IMG.training} alt="Đào tạo nghiệp vụ bảo vệ" loading="lazy" className="hidden h-52 w-full rounded-lg object-cover md:block" />
            <img src={IMG.teamBriefing} alt="Giao ban đầu ca" loading="lazy" className="hidden h-52 w-full rounded-lg object-cover md:block" />
          </div>
          <div className="flex flex-col gap-5">
            <span className="eyebrow self-start">Về chúng tôi</span>
            <h2 className="heading-xl">Lá chắn vàng của doanh nghiệp</h2>
            <p className="text-body-lg text-muted">
              Bảo Vệ Thăng Long cung cấp dịch vụ bảo vệ mục tiêu cố định, bảo vệ sự kiện, áp tải hàng hóa, bảo vệ ngân hàng, vệ sĩ VIP và
              đào tạo nghiệp vụ bảo vệ. Mỗi nhân viên đều được tuyển chọn kỹ lưỡng, đào tạo theo chuẩn Bộ Công an trước khi nhận nhiệm vụ.
            </p>
            <p className="text-body text-muted">
              Phương châm <b className="text-primary">“Ngày an toàn – Đêm an toàn”</b> thể hiện cam kết bảo vệ liên tục 24/7, phản ứng nhanh và
              minh bạch trong báo cáo cho khách hàng.
            </p>
            <div className="grid grid-cols-3 gap-3 pt-2">
              {s.stats.slice(0, 3).map((st) => (
                <div key={st.label} className="rounded-lg bg-surface-alt p-4 text-center">
                  <p className="text-h3 font-bold text-primary tabular-nums">{st.value}</p>
                  <p className="text-body-sm text-muted">{st.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-surface-alt">
        <div className="container-x grid gap-4 md:grid-cols-3 md:gap-6">
          {VALUES.map(({ icon: Ico, title, text, highlight }) => (
            <div key={title} className={highlight ? 'rounded-lg bg-primary p-6 text-on-primary md:p-8' : 'card p-6 md:p-8'}>
              <span className="flex size-12 items-center justify-center rounded-md bg-accent text-on-accent">
                <Ico className="size-6" aria-hidden />
              </span>
              <h3 className={`mt-5 text-h3 font-bold ${highlight ? 'text-accent' : ''}`}>{title}</h3>
              <p className={`mt-2 text-body ${highlight ? 'text-on-dark-muted' : 'text-muted'}`}>{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <SectionHeading eyebrow="Chặng đường" title="Hành trình phát triển" center />
          <ol className="relative grid gap-8 border-l-2 border-accent/40 pl-8 lg:grid-cols-4 lg:border-t-2 lg:border-l-0 lg:pt-10 lg:pl-0">
            {MILESTONES.map((m) => (
              <li key={m.year} className="relative">
                <span className="absolute top-1 -left-[41px] size-4 rounded-full bg-accent ring-4 ring-surface lg:-top-[49px] lg:left-0" aria-hidden />
                <p className="text-title-lg font-bold text-primary">{m.year}</p>
                <p className="mt-1 text-body text-muted">{m.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="stats-pattern bg-primary py-12 text-on-primary md:py-section-md">
        <div className="container-x grid grid-cols-2 gap-8 text-center lg:grid-cols-4">
          {s.stats.map((st) => (
            <div key={st.label}>
              <p className="text-[40px] leading-[48px] font-bold text-accent tabular-nums md:text-display">{st.value}</p>
              <p className="text-body-sm font-semibold md:text-title-md">{st.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <SectionHeading eyebrow="Pháp lý" title="Hồ sơ pháp lý & chứng nhận" desc={`${s.legalName}${s.taxCode ? ` · MST ${s.taxCode}` : ''}`} />
          <div className="grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4">
            {s.licenses.map((l, i) => {
              const Ico = LEGAL_ICONS[i % 4]
              return (
                <a
                  key={l.title}
                  href={l.image || undefined}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card card-hover flex flex-col items-center gap-3 p-4 text-center md:p-6"
                >
                  {l.image ? (
                    <img src={l.image} alt={l.title} loading="lazy" className="aspect-[3/4] w-full rounded-md object-cover" />
                  ) : (
                    <span className="flex aspect-[3/4] w-full items-center justify-center rounded-md bg-surface-alt">
                      <Ico className="size-12 text-primary" aria-hidden />
                    </span>
                  )}
                  <span className="text-label-lg font-semibold">{l.title}</span>
                  {l.description && <span className="text-body-sm text-muted">{l.description}</span>}
                </a>
              )
            })}
          </div>
          {s.profilePdf && (
            <a href={s.profilePdf} target="_blank" rel="noopener noreferrer" className="btn-navy mt-8 w-full md:w-auto">
              <Download className="size-4" aria-hidden /> Tải hồ sơ năng lực (PDF)
            </a>
          )}
          <p className="mt-6 flex items-center gap-2 text-body-sm text-muted">
            <HeartPulse className="size-4 text-accent" aria-hidden /> {s.tagline}
          </p>
        </div>
      </section>

      <CtaBand hotline={s.hotlines[0]} zalo={s.zaloPhone} />
    </>
  )
}
