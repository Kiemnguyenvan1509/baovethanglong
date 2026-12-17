import { Mail, MapPin, Phone, ShieldCheck } from 'lucide-react'
import Link from 'next/link'
import { Logo } from '@/components/Logo'
import { FacebookIcon, ZaloIcon } from '@/components/BrandIcons'
import type { SettingsVM } from '@/lib/data'
import { formatPhone, telHref, zaloHref } from '@/lib/utils'

const QUICK = [
  { href: '/gioi-thieu', label: 'Giới thiệu' },
  { href: '/linh-vuc', label: 'Giải pháp theo lĩnh vực' },
  { href: '/bao-gia', label: 'Báo giá dịch vụ bảo vệ' },
  { href: '/du-an', label: 'Dự án' },
  { href: '/tuyen-dung', label: 'Tuyển dụng' },
  { href: '/tin-tuc', label: 'Tin tức' },
  { href: '/lien-he', label: 'Liên hệ' },
  { href: '/chinh-sach-bao-mat', label: 'Chính sách bảo mật' },
]

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <>
      {/* Mobile: accordion */}
      <details className="group border-b border-outline-dark md:hidden">
        <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between text-title-md font-semibold text-accent">
          {title}
          <span className="text-xl transition-transform group-open:rotate-45" aria-hidden>
            +
          </span>
        </summary>
        <div className="pb-4">{children}</div>
      </details>
      {/* Tablet/desktop */}
      <div className="hidden md:block">
        <h3 className="mb-4 text-title-md font-semibold text-accent">{title}</h3>
        {children}
      </div>
    </>
  )
}

export function Footer({ s, services }: { s: SettingsVM; services: { slug: string; title: string }[] }) {
  const mapSrc =
    s.mapEmbedUrl ||
    `https://www.google.com/maps?q=${encodeURIComponent(s.address)}&output=embed`
  return (
    <footer className="border-t border-outline-dark bg-primary pt-12 pb-24 text-on-primary md:pt-16 md:pb-8">
      <div className="container-x grid gap-8 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
        <div className="flex flex-col gap-5 lg:col-span-4">
          <Logo dark />
          <p className="text-body-sm font-semibold text-on-primary">{s.legalName}</p>
          <ul className="flex flex-col gap-2.5 text-body-sm text-on-dark-muted">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
              {s.address}
            </li>
            <li className="flex items-center gap-2.5">
              <ShieldCheck className="size-4 shrink-0 text-accent" aria-hidden />
              Giấy chứng nhận đủ điều kiện ANTT số {s.licenseNumber}
            </li>
            {s.taxCode && <li className="pl-6">MST: {s.taxCode}</li>}
            <li className="flex items-center gap-2.5 tabular-nums">
              <Phone className="size-4 shrink-0 text-accent" aria-hidden />
              {s.hotlines.map((h, i) => (
                <span key={h}>
                  {i > 0 && ' · '}
                  <a href={telHref(h)} className="hover:text-accent">
                    {formatPhone(h)}
                  </a>
                </span>
              ))}
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="size-4 shrink-0 text-accent" aria-hidden />
              <a href={`mailto:${s.email}`} className="break-all hover:text-accent">
                {s.email}
              </a>
            </li>
          </ul>
          <div className="flex gap-3">
            <a href={s.facebookUrl} target="_blank" rel="noopener noreferrer" className="btn min-h-11 bg-primary-container px-4 text-body-sm">
              <FacebookIcon className="size-5" /> Facebook
            </a>
            <a href={zaloHref(s.zaloPhone)} target="_blank" rel="noopener noreferrer" className="btn min-h-11 bg-zalo px-4 text-body-sm text-white">
              <ZaloIcon className="size-5" /> Zalo
            </a>
          </div>
        </div>

        <div className="lg:col-span-3">
          <FooterCol title="Dịch vụ">
            <ul className="flex flex-col gap-1 text-body-sm text-on-dark-muted md:gap-2.5">
              {services.map((sv) => (
                <li key={sv.slug}>
                  <Link href={`/dich-vu/${sv.slug}`} className="inline-flex min-h-10 items-center hover:text-accent md:min-h-0">
                    {sv.title}
                  </Link>
                </li>
              ))}
            </ul>
          </FooterCol>
        </div>

        <div className="lg:col-span-2">
          <FooterCol title="Liên kết nhanh">
            <ul className="flex flex-col gap-1 text-body-sm text-on-dark-muted md:gap-2.5">
              {QUICK.map((q) => (
                <li key={q.href}>
                  <Link href={q.href} className="inline-flex min-h-10 items-center hover:text-accent md:min-h-0">
                    {q.label}
                  </Link>
                </li>
              ))}
            </ul>
          </FooterCol>
        </div>

        <div className="md:col-span-2 lg:col-span-3">
          <h3 className="mb-4 hidden text-title-md font-semibold text-accent md:block">Bản đồ</h3>
          <iframe
            title="Bản đồ văn phòng Bảo Vệ Thăng Long"
            src={mapSrc}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-48 w-full rounded-md border border-outline-dark grayscale-[30%]"
          />
          <p className="mt-3 text-body-sm text-on-dark-muted">{s.workingHours}</p>
        </div>
      </div>

      <div className="container-x mt-10 flex flex-col items-center justify-between gap-2 border-t border-outline-dark pt-6 text-body-sm text-on-dark-muted md:flex-row">
        <p>
          © {new Date().getFullYear()} {s.brandName}. Design by{' '}
          <a href="https://zalo.me/0817448123" target="_blank" rel="noopener noreferrer" className="font-semibold text-on-primary hover:text-accent">
            BAPAGENCY
          </a>
        </p>
        <p>{s.tagline}</p>
      </div>
    </footer>
  )
}
