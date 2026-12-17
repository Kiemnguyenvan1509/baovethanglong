'use client'

/**
 * Đo lường quảng cáo & chuyển đổi (chạy phía trình duyệt).
 * - Ghi nhận nguồn truy cập đầu tiên (first-touch) trong 90 ngày: UTM, gclid/gbraid/wbraid, fbclid, trang đích, referrer.
 * - track(): đẩy sự kiện vào dataLayer (GTM), gtag (GA4 / Google Ads) và Facebook Pixel nếu có.
 */

type Attribution = {
  utmSource?: string
  utmMedium?: string
  utmCampaign?: string
  utmTerm?: string
  gclid?: string
  fbclid?: string
  landingPage?: string
  referrer?: string
  ts?: number
}

const KEY = 'bvtl_attr'
const TTL = 90 * 24 * 60 * 60 * 1000

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
    fbq?: (...args: unknown[]) => void
  }
}

export function captureAttribution() {
  try {
    const q = new URLSearchParams(window.location.search)
    const fromUrl: Attribution = {
      utmSource: q.get('utm_source') ?? undefined,
      utmMedium: q.get('utm_medium') ?? undefined,
      utmCampaign: q.get('utm_campaign') ?? undefined,
      utmTerm: q.get('utm_term') ?? undefined,
      gclid: q.get('gclid') ?? q.get('gbraid') ?? q.get('wbraid') ?? undefined,
      fbclid: q.get('fbclid') ?? undefined,
    }
    const hasCampaign = Object.values(fromUrl).some(Boolean)
    const saved = getAttribution()
    const expired = !saved.ts || Date.now() - saved.ts > TTL
    // Lượt click quảng cáo mới luôn ghi đè; nếu không thì giữ first-touch
    if (hasCampaign || expired) {
      const ref = document.referrer && !document.referrer.startsWith(window.location.origin) ? document.referrer : undefined
      const next: Attribution = {
        ...(hasCampaign ? {} : saved),
        ...Object.fromEntries(Object.entries(fromUrl).filter(([, v]) => v)),
        landingPage: window.location.pathname + window.location.search,
        referrer: ref ?? (hasCampaign ? undefined : saved.referrer),
        ts: Date.now(),
      }
      localStorage.setItem(KEY, JSON.stringify(next))
    }
  } catch {
    // localStorage bị chặn – bỏ qua
  }
}

export function getAttribution(): Attribution {
  try {
    return JSON.parse(localStorage.getItem(KEY) || '{}') as Attribution
  } catch {
    return {}
  }
}

export function track(event: string, params: Record<string, unknown> = {}) {
  if (typeof window === 'undefined') return
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push({ event, ...params })

  const usesGtm = Boolean(process.env.NEXT_PUBLIC_GTM_ID)
  // Khi dùng GTM, cấu hình tag GA4/Ads/Pixel trong GTM theo sự kiện dataLayer ở trên.
  if (usesGtm) return

  window.gtag?.('event', event, params)
  const adsId = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID
  const label =
    event === 'generate_lead'
      ? process.env.NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL
      : event === 'click_call' || event === 'click_zalo'
        ? process.env.NEXT_PUBLIC_GOOGLE_ADS_CALL_LABEL
        : undefined
  if (adsId && label) window.gtag?.('event', 'conversion', { send_to: `${adsId}/${label}` })
  if (event === 'generate_lead') window.fbq?.('track', 'Lead', params)
  if (event === 'click_call' || event === 'click_zalo') window.fbq?.('track', 'Contact', params)
}
