/**
 * Nhập ảnh thật (lấy từ fanpage + web cũ dvbaove.com, đã tối ưu ở assets/photos) vào thư viện Media
 * và gắn vào Dịch vụ, Dự án, Tin tức, Cài đặt (giấy phép).
 * An toàn khi chạy lại: ảnh đã có (cùng tên file) sẽ được dùng lại.
 *
 * Chạy: npx payload run scripts/import-photos.ts
 */
import fs from 'fs'
import path from 'path'
import type { Payload } from 'payload'
import { getPayload } from 'payload'
import config from '@payload-config'

const DIR = path.resolve(process.cwd(), 'assets/photos')
const ctx = { disableRevalidate: true, skipNotify: true }

const ALT: Record<string, string> = {
  'dv-co-dinh-kho-van': 'Đội bảo vệ Thăng Long tại kho vận khu công nghiệp',
  'dv-co-dinh-chot-gac': 'Nhân viên bảo vệ trực chốt gác cổng',
  'dv-co-dinh-chung-cu': 'Bảo vệ trực sảnh chung cư',
  'dv-co-dinh-kho-xuong': 'Ca trực bảo vệ tại kho xưởng',
  'dv-co-dinh-nha-hang': 'Bảo vệ trực tại nhà hàng – khu du lịch',
  'dv-su-kien-ztech': 'Đội bảo vệ sự kiện công nghệ Z-Tech Unite',
  'dv-su-kien-doi-hinh': 'Đội hình bảo vệ sự kiện trước giờ khai mạc',
  'dv-su-kien-le-khoi-cong': 'Bảo vệ lễ khởi công – sân khấu sự kiện',
  'dv-ap-tai-minh-hoa': 'Minh họa dịch vụ áp tải hàng hóa',
  'dv-ngan-hang-minh-hoa': 'Minh họa dịch vụ áp tải tiền, bảo vệ ngân hàng',
  'dv-vip-ho-tong': 'Vệ sĩ hộ tống khách VIP',
  'dv-vip-tiep-don': 'Vệ sĩ tháp tùng khách mời',
  'dv-dao-tao-pccc': 'Huấn luyện sử dụng bình chữa cháy',
  'dv-dao-tao-lop-hoc': 'Lớp bồi dưỡng an toàn phòng cháy chữa cháy',
  'dv-dao-tao-dap-lua': 'Thực hành dập lửa',
  'dv-dao-tao-binh-chua-chay': 'Kiểm tra bình chữa cháy',
  'da-airo-doi-hinh': 'Đội bảo vệ sự kiện ra mắt AIRO tại Vạn Hạnh Mall',
  'da-airo-doi-hinh-2': 'Đội hình bảo vệ sự kiện AIRO',
  'da-airo-tham-do': 'Bảo vệ kiểm soát lối thảm đỏ sự kiện AIRO',
  'da-airo-cua-hang': 'Bảo vệ trực khu vực cửa hàng sự kiện AIRO',
  'da-kho-van-toan-canh': 'Đội bảo vệ tại kho vận',
  'da-kho-van-khao-sat': 'Khảo sát mục tiêu kho vận',
  'da-kho-van-tuan-tra': 'Tuần tra khuôn viên kho vận',
  'da-kho-van-giao-ban': 'Giao ban ca trực tại kho vận',
  'da-kho-van-doi-ngu': 'Đội ngũ bảo vệ Thăng Long',
  'da-tttm-doi-hinh': 'Đội bảo vệ sự kiện tại trung tâm thương mại',
  'da-tttm-doi-hinh-2': 'Đội hình bảo vệ sự kiện tại TTTM',
  'da-tttm-kiem-soat': 'Kiểm soát khu vực khán giả',
  'da-tttm-chot': 'Bảo vệ trực chốt tại trung tâm thương mại',
  'tin-tuan-tra-timemark': 'Bảo vệ tuần tra, ghi nhận bằng ứng dụng chấm công hình ảnh',
  'nv-chao': 'Nhân viên bảo vệ Thăng Long chào khách',
  'doi-ngu-tap-the': 'Tập thể đội ngũ bảo vệ Thăng Long',
  'doi-ngu-celadon': 'Đội bảo vệ tại mục tiêu',
  'phap-ly-antt-109': 'Giấy chứng nhận đủ điều kiện về an ninh, trật tự số 109/GCN-C01',
  'phap-ly-dkkd': 'Giấy chứng nhận đăng ký doanh nghiệp – MST 0319183823',
}

async function media(payload: Payload, name: string): Promise<number | string> {
  const filename = `${name}.jpg`
  const found = await payload.find({
    collection: 'media',
    where: { filename: { in: [`${name}.webp`, `${name}.jpg`] } },
    limit: 1,
    overrideAccess: true,
  })
  if (found.docs[0]) return found.docs[0].id
  const filePath = path.join(DIR, filename)
  const data = fs.readFileSync(filePath)
  const doc = await payload.create({
    collection: 'media',
    overrideAccess: true,
    context: ctx,
    data: { alt: ALT[name] ?? 'Bảo vệ Thăng Long' },
    file: { data, mimetype: 'image/jpeg', name: filename, size: data.length },
  })
  payload.logger.info(`  ✓ media ${filename}`)
  return doc.id
}

const ids = async (payload: Payload, names: string[]) => Promise.all(names.map((n) => media(payload, n)))

const payload = await getPayload({ config })
payload.logger.info('📷 Nhập ảnh vào CMS...')

// ----- Dịch vụ -----
const SERVICES: Record<string, { hero: string; gallery: string[] }> = {
  'bao-ve-muc-tieu-co-dinh': {
    hero: 'dv-co-dinh-kho-van',
    gallery: ['dv-co-dinh-chot-gac', 'dv-co-dinh-chung-cu', 'dv-co-dinh-kho-xuong', 'dv-co-dinh-nha-hang', 'da-kho-van-tuan-tra', 'nv-chao'],
  },
  'bao-ve-su-kien': { hero: 'dv-su-kien-ztech', gallery: ['dv-su-kien-doi-hinh', 'da-airo-doi-hinh', 'da-tttm-kiem-soat', 'dv-su-kien-le-khoi-cong'] },
  'ap-tai-hang-hoa': { hero: 'dv-ap-tai-minh-hoa', gallery: [] },
  'bao-ve-ngan-hang': { hero: 'dv-ngan-hang-minh-hoa', gallery: [] },
  'bao-ve-yeu-nhan-vip': { hero: 'dv-vip-ho-tong', gallery: ['dv-vip-tiep-don'] },
  'dao-tao-nghiep-vu-bao-ve': { hero: 'dv-dao-tao-pccc', gallery: ['dv-dao-tao-lop-hoc', 'dv-dao-tao-dap-lua', 'dv-dao-tao-binh-chua-chay'] },
}
for (const [slug, img] of Object.entries(SERVICES)) {
  const r = await payload.find({ collection: 'services', where: { slug: { equals: slug } }, limit: 1, overrideAccess: true })
  if (!r.docs[0]) continue
  await payload.update({
    collection: 'services',
    id: r.docs[0].id,
    overrideAccess: true,
    context: ctx,
    data: { heroImage: await media(payload, img.hero), gallery: await ids(payload, img.gallery) } as never,
  })
  payload.logger.info(`  ✓ dịch vụ ${slug}`)
}

// ----- Dự án: thay dự án mẫu bằng dự án thật có ảnh -----
const OLD_SAMPLES = ['nha-may-cong-nghe-cao-tan-binh', 'trien-lam-quoc-te-secc', 'khach-san-to-hop-thuong-mai-dong-khoi']
await payload.delete({ collection: 'projects', where: { slug: { in: OLD_SAMPLES } }, overrideAccess: true, context: ctx })

const svcId = async (slug: string) =>
  (await payload.find({ collection: 'services', where: { slug: { equals: slug } }, limit: 1, overrideAccess: true })).docs[0]?.id

const PROJECTS = [
  {
    slug: 'su-kien-ra-mat-airo-van-hanh-mall',
    title: 'Sự kiện ra mắt AIRO – Vạn Hạnh Mall',
    category: 'su-kien',
    client: 'Công ty CP Truyền thông & Giải trí AIRO',
    location: 'Vạn Hạnh Mall, TP.HCM',
    year: 2026,
    schedule: 'Sự kiện',
    excerpt: 'Bảo vệ an ninh, kiểm soát lối thảm đỏ và khu vực cửa hàng trong sự kiện ra mắt AIRO.',
    challenge: 'Sự kiện ra mắt tại trung tâm thương mại đông khách, cần giữ lối đi thảm đỏ thông thoáng và an toàn cho khách mời.',
    solution: 'Bố trí đội hình bảo vệ đồng phục tại cổng, dọc lối thảm đỏ và trong khu vực cửa hàng; tuần tra và ghi nhận bằng ứng dụng chấm công hình ảnh.',
    service: 'bao-ve-su-kien',
    cover: 'da-airo-doi-hinh',
    gallery: ['da-airo-doi-hinh-2', 'da-airo-tham-do', 'da-airo-cua-hang'],
    featured: true,
  },
  {
    slug: 'su-kien-cong-nghe-z-tech-unite',
    title: 'Sự kiện công nghệ Z-Tech Unite',
    category: 'su-kien',
    location: 'Đông Hòa, TP.HCM',
    year: 2026,
    schedule: 'Sự kiện',
    excerpt: 'Đội bảo vệ đồng phục trực khu triển lãm công nghệ, kiểm soát gian hàng và luồng khách.',
    challenge: 'Khu triển lãm nhiều gian hàng thiết bị công nghệ giá trị cao, lượng khách tham quan lớn.',
    solution: 'Phân chốt theo từng khu gian hàng, phối hợp ban tổ chức điều phối luồng khách và giám sát tài sản trưng bày.',
    service: 'bao-ve-su-kien',
    cover: 'dv-su-kien-ztech',
    gallery: ['dv-su-kien-doi-hinh'],
    featured: true,
  },
  {
    slug: 'bao-ve-kho-van-khu-cong-nghiep',
    title: 'Bảo vệ kho vận – khu công nghiệp',
    category: 'nha-may',
    location: 'TP.HCM',
    year: 2026,
    schedule: '24/7',
    excerpt: 'Khảo sát, bố trí chốt và tuần tra 24/7 cho kho vận, nhà xưởng trong khu công nghiệp.',
    challenge: 'Khuôn viên rộng, nhiều dock xuất nhập hàng và lượng xe tải ra vào liên tục.',
    solution: 'Khảo sát thực địa cùng chủ đầu tư, bố trí chốt kiểm soát cổng, tuần tra khu dock và giao ban đầu ca.',
    service: 'bao-ve-muc-tieu-co-dinh',
    cover: 'da-kho-van-doi-ngu',
    gallery: ['da-kho-van-toan-canh', 'da-kho-van-khao-sat', 'da-kho-van-tuan-tra', 'da-kho-van-giao-ban', 'dv-co-dinh-kho-xuong'],
    featured: true,
  },
  {
    slug: 'su-kien-tai-trung-tam-thuong-mai',
    title: 'Sự kiện fan meeting tại trung tâm thương mại',
    category: 'su-kien',
    location: 'TP.HCM',
    year: 2026,
    schedule: 'Sự kiện',
    excerpt: 'Kiểm soát khu vực khán giả, giữ trật tự và bảo vệ khách mời trong sự kiện tại trung tâm thương mại.',
    challenge: 'Đông người hâm mộ tập trung trong không gian trung tâm thương mại, cần giữ lối đi và an toàn cho khách mời.',
    solution: 'Bố trí vệ sĩ tháp tùng khách mời, chốt bảo vệ tại hàng rào khán giả và các lối thoát hiểm.',
    service: 'bao-ve-su-kien',
    cover: 'da-tttm-doi-hinh',
    gallery: ['da-tttm-doi-hinh-2', 'da-tttm-kiem-soat', 'da-tttm-chot'],
    featured: false,
  },
]
for (const p of PROJECTS) {
  const { cover, gallery, service, slug, ...rest } = p
  const exists = await payload.find({ collection: 'projects', where: { slug: { equals: slug } }, limit: 1, overrideAccess: true })
  const data = {
    ...rest,
    slug,
    coverImage: await media(payload, cover),
    gallery: await ids(payload, gallery),
    services: [await svcId(service)].filter(Boolean),
  }
  if (exists.docs[0]) await payload.update({ collection: 'projects', id: exists.docs[0].id, data: data as never, overrideAccess: true, context: ctx })
  else await payload.create({ collection: 'projects', data: data as never, overrideAccess: true, context: ctx })
  payload.logger.info(`  ✓ dự án ${slug}`)
}

// ----- Tin tức -----
const POSTS: Record<string, string> = {
  'dien-tap-pccc-dinh-ky-tai-khu-cong-nghiep': 'dv-dao-tao-pccc',
  'ung-dung-tuan-tra-qr-bao-cao-thoi-gian-thuc': 'tin-tuan-tra-timemark',
  'hoan-thanh-khoa-boi-duong-chi-huy-muc-tieu': 'dv-dao-tao-lop-hoc',
}
for (const [slug, img] of Object.entries(POSTS)) {
  const r = await payload.find({ collection: 'posts', where: { slug: { equals: slug } }, limit: 1, overrideAccess: true })
  if (!r.docs[0]) continue
  await payload.update({ collection: 'posts', id: r.docs[0].id, data: { coverImage: await media(payload, img) } as never, overrideAccess: true, context: ctx })
  payload.logger.info(`  ✓ tin ${slug}`)
}

// ----- Pháp lý (theo giấy tờ trên web cũ, năm 2025–2026) -----
await payload.updateGlobal({
  slug: 'site-settings',
  overrideAccess: true,
  context: ctx,
  data: {
    legalName: 'Công ty Cổ phần Giải pháp Công nghệ Bảo vệ Thăng Long',
    taxCode: '0319183823',
    licenseNumber: '109/GCN-C01',
    licenses: [
      {
        title: 'Giấy chứng nhận ANTT',
        description: 'Số 109/GCN-C01 – Công an TP.HCM',
        image: await media(payload, 'phap-ly-antt-109'),
      },
      { title: 'Đăng ký doanh nghiệp', description: 'MST 0319183823', image: await media(payload, 'phap-ly-dkkd') },
      { title: 'Bảo hiểm trách nhiệm', description: 'Bảo hiểm trách nhiệm nghề nghiệp' },
      { title: 'ISO 9001', description: 'Hệ thống quản lý chất lượng' },
    ],
  } as never,
})
payload.logger.info('  ✓ cài đặt pháp lý')
payload.logger.info('✅ Xong!')
process.exit(0)
