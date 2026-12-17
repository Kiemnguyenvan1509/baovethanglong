'use client'

import { usePathname } from 'next/navigation'
import Script from 'next/script'
import { useEffect } from 'react'
import { captureAttribution, track } from '@/lib/analytics'

const GTM = process.env.NEXT_PUBLIC_GTM_ID
const GA4 = process.env.NEXT_PUBLIC_GA4_ID
const ADS = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID
const PIXEL = process.env.NEXT_PUBLIC_FB_PIXEL_ID

/**
 * Nạp công cụ đo lường theo biến môi trường:
 * - NEXT_PUBLIC_GTM_ID (khuyên dùng): mọi tag cấu hình trong Google Tag Manager.
 * - Hoặc NEXT_PUBLIC_GA4_ID + NEXT_PUBLIC_GOOGLE_ADS_ID (gtag trực tiếp) + NEXT_PUBLIC_FB_PIXEL_ID.
 * Tự ghi nhận sự kiện: bấm gọi (click_call), bấm Zalo (click_zalo); form gửi thành công gọi track('generate_lead').
 */
export function Analytics() {
  const pathname = usePathname()

  useEffect(() => {
    captureAttribution()
  }, [pathname])

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.('a')
      if (!a) return
      const href = a.getAttribute('href') || ''
      if (href.startsWith('tel:')) track('click_call', { phone: href.slice(4), page: window.location.pathname })
      else if (href.includes('zalo.me')) track('click_zalo', { page: window.location.pathname })
    }
    document.addEventListener('click', onClick, { capture: true })
    return () => document.removeEventListener('click', onClick, { capture: true })
  }, [])

  return (
    <>
      {GTM && (
        <Script id="gtm" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM}');`}
        </Script>
      )}
      {!GTM && (GA4 || ADS) && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA4 || ADS}`} strategy="afterInteractive" />
          <Script id="gtag-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());${GA4 ? `gtag('config','${GA4}');` : ''}${ADS ? `gtag('config','${ADS}');` : ''}`}
          </Script>
        </>
      )}
      {!GTM && PIXEL && (
        <Script id="fb-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${PIXEL}');fbq('track','PageView');`}
        </Script>
      )}
    </>
  )
}
