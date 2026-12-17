import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import type { Metadata } from 'next'
import { ContactForm } from '@/components/forms/ContactForm'
import { FacebookIcon, ZaloIcon } from '@/components/BrandIcons'
import { PageHero } from '@/components/ui'
import { getSettings } from '@/lib/data'
import { IMG } from '@/lib/images'
import { formatPhone, telHref, zaloHref } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Liên hệ',
  description: 'Liên hệ Bảo Vệ Thăng Long – hotline 24/7 098 116 5566. Văn phòng tại TP.HCM.',
  alternates: { canonical: '/lien-he' },
}

export const revalidate = 300

export default async function ContactPage() {
  const s = await getSettings()
  const mapSrc = s.mapEmbedUrl || `https://www.google.com/maps?q=${encodeURIComponent(s.address)}&output=embed`
  const directions = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(s.address)}`

  return (
    <>
      <PageHero title="Liên hệ với chúng tôi" desc={s.workingHours} image={IMG.building} crumbs={[{ label: 'Liên hệ' }]} />

      <section className="container-x relative z-10 -mt-6 grid gap-4 md:-mt-10 md:grid-cols-3 md:gap-6">
        <div className="card flex flex-col gap-3 p-5 shadow-xl md:p-6">
          <span className="flex size-12 items-center justify-center rounded-md bg-primary text-accent">
            <Phone className="size-6" aria-hidden />
          </span>
          <h2 className="text-title-lg font-semibold">Hotline 24/7</h2>
          {s.hotlines.map((h) => (
            <a key={h} href={telHref(h)} className="btn bg-success text-white tabular-nums">
              <Phone className="size-4" aria-hidden /> {formatPhone(h)}
            </a>
          ))}
        </div>
        <a href={`mailto:${s.email}`} className="card card-hover flex flex-col gap-3 p-5 shadow-xl md:p-6">
          <span className="flex size-12 items-center justify-center rounded-md bg-primary text-accent">
            <Mail className="size-6" aria-hidden />
          </span>
          <h2 className="text-title-lg font-semibold">Email</h2>
          <p className="break-all text-body text-muted">{s.email}</p>
          <span className="mt-auto text-label-lg font-semibold text-primary">Gửi email →</span>
        </a>
        <a href={directions} target="_blank" rel="noopener noreferrer" className="card card-hover flex flex-col gap-3 p-5 shadow-xl md:p-6">
          <span className="flex size-12 items-center justify-center rounded-md bg-primary text-accent">
            <MapPin className="size-6" aria-hidden />
          </span>
          <h2 className="text-title-lg font-semibold">Văn phòng</h2>
          <p className="text-body text-muted">{s.address}</p>
          <span className="mt-auto text-label-lg font-semibold text-primary">Chỉ đường →</span>
        </a>
      </section>

      <section className="section">
        <div className="container-x grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="heading-xl mb-2">Gửi tin nhắn</h2>
            <p className="mb-6 text-body text-muted">Chúng tôi phản hồi trong {s.responseTime} (giờ hành chính) và trong ngày với các yêu cầu ngoài giờ.</p>
            <ContactForm />
          </div>
          <div className="flex flex-col gap-4">
            <iframe
              title="Bản đồ văn phòng Bảo Vệ Thăng Long"
              src={mapSrc}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-60 w-full rounded-lg border border-outline md:h-[420px]"
            />
            <p className="flex items-center gap-2 text-body text-muted">
              <Clock className="size-5 text-accent" aria-hidden /> {s.workingHours}
            </p>
            <div className="grid grid-cols-2 gap-3">
              <a href={zaloHref(s.zaloPhone)} target="_blank" rel="noopener noreferrer" className="btn bg-zalo text-white">
                <ZaloIcon className="size-5" /> Chat Zalo
              </a>
              <a href={s.facebookUrl} target="_blank" rel="noopener noreferrer" className="btn bg-[#1877F2] text-white">
                <FacebookIcon className="size-5" /> Facebook
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
