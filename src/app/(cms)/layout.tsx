import type { Metadata } from 'next'
import { Be_Vietnam_Pro } from 'next/font/google'
import './admin.css'

const font = Be_Vietnam_Pro({
  subsets: ['latin', 'vietnamese'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-be-vietnam',
})

export const metadata: Metadata = {
  title: { default: 'Quản trị – Bảo Vệ Thăng Long', template: '%s – Quản trị Bảo Vệ Thăng Long' },
  robots: { index: false, follow: false },
  icons: { icon: '/icon.png' },
}

/** Layout gốc riêng cho trang quản trị (tách khỏi giao diện website). */
export default function CmsRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className={font.variable}>
      <body>{children}</body>
    </html>
  )
}
