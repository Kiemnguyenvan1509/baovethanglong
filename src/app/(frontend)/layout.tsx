import type { Metadata, Viewport } from 'next'
import { Be_Vietnam_Pro } from 'next/font/google'
import { ActionBar } from '@/components/layout/ActionBar'
import { Footer } from '@/components/layout/Footer'
import { Header } from '@/components/layout/Header'
import { TopBar } from '@/components/layout/TopBar'
import { Analytics } from '@/components/Analytics'
import { JsonLd } from '@/components/JsonLd'
import { PAGE_SEO } from '@/content/seo'
import { getServices, getSettings } from '@/lib/data'
import { SITE_URL } from '@/lib/utils'
import './globals.css'

const font = Be_Vietnam_Pro({
  subsets: ['latin', 'vietnamese'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-be-vietnam',
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: PAGE_SEO.home.title,
    template: '%s | Bảo Vệ Thăng Long',
  },
  description: PAGE_SEO.home.description,
  openGraph: {
    type: 'website',
    locale: 'vi_VN',
    siteName: 'Bảo Vệ Thăng Long',
    title: PAGE_SEO.home.title,
    description: PAGE_SEO.home.description,
    images: [{ url: '/images/hero-guards.webp', width: 904, height: 631, alt: 'Đội ngũ bảo vệ Thăng Long Security' }],
  },
  twitter: { card: 'summary_large_image' },
  robots: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.NEXT_PUBLIC_FB_DOMAIN_VERIFICATION
      ? { 'facebook-domain-verification': process.env.NEXT_PUBLIC_FB_DOMAIN_VERIFICATION }
      : undefined,
  },
  formatDetection: { telephone: false },
}

export const viewport: Viewport = {
  themeColor: '#0E0E10',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
}

export default async function FrontendLayout({ children }: { children: React.ReactNode }) {
  const [s, services] = await Promise.all([getSettings(), getServices()])
  const nav = services.map(({ slug, title }) => ({ slug, title }))

  const orgLd = {
    '@context': 'https://schema.org',
    '@type': 'SecurityService',
    name: s.brandName,
    legalName: s.legalName,
    url: SITE_URL,
    logo: `${SITE_URL}/brand/logo-512.png`,
    image: `${SITE_URL}/brand/logo-512.png`,
    slogan: s.tagline,
    telephone: s.hotlines[0],
    email: s.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: s.address,
      addressLocality: 'TP. Hồ Chí Minh',
      addressCountry: 'VN',
    },
    ...(s.latitude && s.longitude
      ? { geo: { '@type': 'GeoCoordinates', latitude: s.latitude, longitude: s.longitude } }
      : {}),
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '00:00',
      closes: '23:59',
    },
    areaServed: [
      { '@type': 'City', name: 'Thành phố Hồ Chí Minh' },
      { '@type': 'AdministrativeArea', name: 'Bình Dương' },
      { '@type': 'AdministrativeArea', name: 'Đồng Nai' },
    ],
    priceRange: 'Liên hệ',
    ...(s.taxCode ? { taxID: s.taxCode } : {}),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Dịch vụ bảo vệ',
      itemListElement: services.map((sv) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: sv.title, url: `${SITE_URL}/dich-vu/${sv.slug}` },
      })),
    },
    sameAs: [s.facebookUrl],
  }

  const websiteLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Bảo Vệ Thăng Long',
    url: SITE_URL,
    inLanguage: 'vi-VN',
  }

  return (
    <html lang="vi" className={font.variable}>
      <body>
        <a href="#noi-dung" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:rounded-md focus:bg-accent focus:px-4 focus:py-2">
          Bỏ qua tới nội dung
        </a>
        <TopBar s={s} />
        <Header services={nav} hotline={s.hotlines[0]} zalo={s.zaloPhone} />
        <main id="noi-dung">{children}</main>
        <Footer s={s} services={nav} />
        <ActionBar hotline={s.hotlines[0]} zalo={s.zaloPhone} />
        <JsonLd data={[orgLd, websiteLd]} />
        <Analytics />
      </body>
    </html>
  )
}
