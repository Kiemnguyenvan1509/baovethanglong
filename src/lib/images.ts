// Ảnh dự phòng (ảnh thật của doanh nghiệp, tối ưu WebP) – chỉ hiển thị khi mục trong CMS chưa có ảnh.
// Ảnh tải lên trang quản trị (Dịch vụ / Dự án / Tin tức / Lĩnh vực) luôn được ưu tiên.
export const IMG = {
  hero: '/images/hero-guards.webp',
  teamBriefing: '/images/team.webp',
  partner: '/images/team.webp',
  fixedSite: '/images/factory.webp',
  factory: '/images/factory.webp',
  event: '/images/event.webp',
  secc: '/images/event.webp',
  escort: '/images/escort.webp',
  bank: '/images/bank.webp',
  vip: '/images/vip.webp',
  gate: '/images/gate.webp',
  training: '/images/training.webp',
  fire: '/images/training.webp',
  drill: '/images/training.webp',
  commander: '/images/commander.webp',
  nightPatrol: '/images/night-patrol.webp',
  building: '/images/building.webp',
  recruit: '/images/hero-guards.webp',
} as const

export type ImgKey = keyof typeof IMG
