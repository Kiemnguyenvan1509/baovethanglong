/**
 * Bộ từ khóa & nội dung SEO.
 * - SERVICE_SEO: title/meta tối ưu cho 6 trang dịch vụ (ghi vào trường SEO trong CMS bằng scripts/apply-seo.ts).
 * - DEFAULT_INDUSTRIES: landing page theo lĩnh vực /linh-vuc/[slug] – trang đích cho từng nhóm quảng cáo Google Ads.
 * Từ khóa chính đặt trong: title, H1, đoạn mở đầu, 1–2 tiêu đề H2, alt ảnh, slug.
 */
import type { ImgKey } from '@/lib/images'

export const SERVICE_SEO: Record<string, { h1: string; title: string; description: string; keywords: string[] }> = {
  'bao-ve-muc-tieu-co-dinh': {
    h1: 'Dịch vụ bảo vệ tòa nhà, nhà máy, văn phòng – mục tiêu cố định',
    title: 'Dịch Vụ Bảo Vệ Tòa Nhà, Nhà Máy, Văn Phòng TP.HCM 24/7',
    description:
      'Dịch vụ bảo vệ mục tiêu cố định tại TP.HCM: tòa nhà, nhà máy, kho bãi, chung cư, văn phòng. Trực 24/7, bàn giao nhân sự 24–48h. Khảo sát & báo giá miễn phí.',
    keywords: ['dịch vụ bảo vệ tòa nhà', 'bảo vệ văn phòng', 'bảo vệ mục tiêu cố định', 'thuê bảo vệ 24/7'],
  },
  'bao-ve-su-kien': {
    h1: 'Dịch vụ bảo vệ sự kiện chuyên nghiệp tại TP.HCM',
    title: 'Dịch Vụ Bảo Vệ Sự Kiện TP.HCM – Huy Động Nhanh 24h',
    description:
      'Thuê bảo vệ sự kiện tại TP.HCM: hội nghị, khai trương, triển lãm, liveshow, fan meeting. Kiểm soát đám đông, an ninh sân khấu, vệ sĩ khách mời. Báo giá trong 30 phút.',
    keywords: ['dịch vụ bảo vệ sự kiện', 'thuê bảo vệ sự kiện', 'bảo vệ sự kiện tphcm', 'an ninh sự kiện'],
  },
  'ap-tai-hang-hoa': {
    h1: 'Dịch vụ áp tải hàng hóa, áp tải tiền',
    title: 'Dịch Vụ Áp Tải Hàng Hóa, Áp Tải Tiền An Toàn – TP.HCM',
    description:
      'Dịch vụ áp tải hàng hóa giá trị cao, tiền mặt, hồ sơ quan trọng theo chuyến hoặc tuyến cố định. Giám sát hành trình liên tục, bàn giao có biên bản. Gọi 098 116 5566.',
    keywords: ['dịch vụ áp tải hàng hóa', 'áp tải tiền', 'hộ tống hàng hóa', 'áp tải hàng hóa tphcm'],
  },
  'bao-ve-ngan-hang': {
    h1: 'Dịch vụ bảo vệ ngân hàng, phòng giao dịch, ATM',
    title: 'Dịch Vụ Bảo Vệ Ngân Hàng, Phòng Giao Dịch, ATM – TP.HCM',
    description:
      'Bảo vệ ngân hàng, phòng giao dịch, kho quỹ và ATM theo chuẩn an ninh tổ chức tài chính. Nhân sự được đào tạo riêng, diễn tập tình huống định kỳ. Khảo sát miễn phí.',
    keywords: ['bảo vệ ngân hàng', 'bảo vệ phòng giao dịch', 'bảo vệ atm'],
  },
  'bao-ve-yeu-nhan-vip': {
    h1: 'Dịch vụ thuê vệ sĩ riêng – bảo vệ yếu nhân VIP',
    title: 'Thuê Vệ Sĩ Riêng TP.HCM – Vệ Sĩ 3in1 Bảo Vệ, Tài Xế',
    description:
      'Dịch vụ thuê vệ sĩ chuyên nghiệp tại TP.HCM cho doanh nhân, nghệ sĩ, khách VIP. Vệ sĩ 3in1: bảo vệ – vệ sĩ – tài xế riêng, thuê theo giờ hoặc theo ngày. Bảo mật tuyệt đối.',
    keywords: ['thuê vệ sĩ', 'dịch vụ vệ sĩ', 'thuê vệ sĩ riêng', 'vệ sĩ tphcm', 'thuê vệ sĩ theo giờ'],
  },
  'dao-tao-nghiep-vu-bao-ve': {
    h1: 'Đào tạo nghiệp vụ bảo vệ & PCCC cho doanh nghiệp',
    title: 'Đào Tạo Nghiệp Vụ Bảo Vệ, PCCC Cho Doanh Nghiệp – TP.HCM',
    description:
      'Khóa đào tạo nghiệp vụ bảo vệ, phòng cháy chữa cháy, sơ cấp cứu cho đội bảo vệ nội bộ. Học tại doanh nghiệp, 70% thực hành, cấp chứng chỉ khi hoàn thành.',
    keywords: ['đào tạo nghiệp vụ bảo vệ', 'khóa học nghiệp vụ bảo vệ', 'huấn luyện pccc doanh nghiệp'],
  },
}

export const PAGE_SEO = {
  home: {
    title: 'Dịch Vụ Bảo Vệ Chuyên Nghiệp TP.HCM – Công Ty Bảo Vệ Uy Tín 24/7',
    description:
      'Công ty bảo vệ Thăng Long: bảo vệ tòa nhà, nhà máy, chung cư, sự kiện, vệ sĩ tại TP.HCM. Trực 24/7, đủ điều kiện ANTT. Báo giá miễn phí trong 30 phút.',
  },
  services: {
    title: 'Dịch Vụ Bảo Vệ Trọn Gói Tại TP.HCM – Giá Thuê Bảo Vệ Hợp Lý',
    description:
      'Các dịch vụ bảo vệ của Thăng Long: bảo vệ tòa nhà, nhà máy, sự kiện, áp tải hàng hóa, ngân hàng, vệ sĩ VIP, đào tạo nghiệp vụ. Chi phí minh bạch, khảo sát miễn phí.',
  },
  industries: {
    title: 'Giải Pháp Bảo Vệ Theo Lĩnh Vực – Nhà Máy, Chung Cư, Trường Học',
    description:
      'Phương án bảo vệ chuyên biệt cho nhà máy, kho bãi, chung cư, tòa nhà văn phòng, công trình, trường học, bệnh viện, nhà hàng – khách sạn tại TP.HCM.',
  },
  quote: {
    title: 'Báo Giá Dịch Vụ Bảo Vệ Miễn Phí – Phản Hồi Trong 30 Phút',
    description:
      'Nhận báo giá thuê bảo vệ theo số chốt, số ca, khu vực. Khảo sát tận nơi miễn phí, không ràng buộc. Gọi 098 116 5566 hoặc gửi yêu cầu online.',
  },
  careers: {
    title: 'Tuyển Dụng Bảo Vệ TP.HCM – Lương 8–11 Triệu, Có Chỗ Ở',
    description:
      'Tuyển nhân viên bảo vệ tại TP.HCM: bảo vệ nhà máy, tòa nhà, sự kiện. Lương cạnh tranh, BHXH, bảo hiểm tai nạn 24/7, đào tạo có chứng chỉ. Nộp hồ sơ online.',
  },
}

export type DefaultIndustry = {
  slug: string
  title: string // H1 – chứa từ khóa chính
  navLabel: string
  keyword: string
  icon: string
  image: ImgKey
  metaTitle: string
  metaDescription: string
  intro: string
  painPoints: string[]
  solutions: { title: string; description: string }[]
  checklist: string[]
  relatedServices: string[]
  faq: { question: string; answer: string }[]
}

export const DEFAULT_INDUSTRIES: DefaultIndustry[] = [
  {
    slug: 'bao-ve-nha-may',
    title: 'Dịch vụ bảo vệ nhà máy, khu công nghiệp',
    navLabel: 'Nhà máy – KCN',
    keyword: 'bảo vệ nhà máy',
    icon: 'building-2',
    image: 'factory',
    metaTitle: 'Dịch Vụ Bảo Vệ Nhà Máy, Khu Công Nghiệp Uy Tín – TP.HCM',
    metaDescription:
      'Dịch vụ bảo vệ nhà máy, xí nghiệp, khu công nghiệp tại TP.HCM, Bình Dương: kiểm soát công nhân, xe tải ra vào, chống thất thoát hàng hóa, tuần tra 24/7. Báo giá miễn phí.',
    intro:
      'Nhà máy có hàng trăm công nhân, xe container ra vào liên tục và tài sản giá trị lớn – chỉ một sơ hở ở cổng hay khu kho cũng gây thất thoát. Dịch vụ bảo vệ nhà máy của Thăng Long xây dựng phương án riêng cho từng xưởng sau khảo sát thực tế, kết hợp chốt cố định, tuần tra và kiểm tra đột xuất.',
    painPoints: [
      'Thất thoát nguyên vật liệu, thành phẩm qua cổng và khu bốc xếp',
      'Khó kiểm soát công nhân, nhà thầu, khách ra vào giờ cao điểm đổi ca',
      'Xe tải, container ra vào không đối chiếu chứng từ',
      'Nguy cơ cháy nổ tại khu kho, xưởng sản xuất ban đêm',
    ],
    solutions: [
      { title: 'Kiểm soát cổng & phương tiện', description: 'Đối chiếu thẻ, phiếu xuất nhập, niêm phong xe; ghi sổ và chụp ảnh lưu vết.' },
      { title: 'Soi chiếu – kiểm tra tư trang', description: 'Kiểm tra tư trang công nhân theo quy định nội bộ, ngăn mang hàng ra ngoài.' },
      { title: 'Tuần tra vành đai 24/7', description: 'Tuần tra theo tuyến, quét điểm tuần tra có giờ – hình ảnh, báo cáo cho khách hàng.' },
      { title: 'Phối hợp PCCC', description: 'Nhân sự được huấn luyện PCCC, phát hiện và xử lý ban đầu sự cố cháy nổ.' },
    ],
    checklist: ['Khảo sát sơ đồ nhà máy miễn phí', 'Phương án chốt – ca trực riêng', 'Bàn giao nhân sự 24–48h', 'Báo cáo ca trực hằng ngày'],
    relatedServices: ['bao-ve-muc-tieu-co-dinh', 'dao-tao-nghiep-vu-bao-ve'],
    faq: [
      { question: 'Nhà máy cần bao nhiêu bảo vệ?', answer: 'Tùy số cổng, diện tích và số ca. Nhà máy vừa thường cần 2–3 chốt trực 24/7; chúng tôi khảo sát miễn phí để đề xuất chính xác.' },
      { question: 'Có nhận bảo vệ nhà máy ở Bình Dương, Đồng Nai không?', answer: 'Có. Vui lòng gửi địa chỉ nhà máy, chúng tôi sẽ khảo sát và báo giá theo khu vực.' },
      { question: 'Nếu xảy ra mất mát hàng hóa thì xử lý thế nào?', answer: 'Trách nhiệm và mức bồi thường được ghi rõ trong hợp đồng; công ty phối hợp điều tra, báo cáo đầy đủ cho khách hàng.' },
    ],
  },
  {
    slug: 'bao-ve-kho-bai',
    title: 'Dịch vụ bảo vệ kho bãi, kho xưởng, trung tâm logistics',
    navLabel: 'Kho bãi – logistics',
    keyword: 'bảo vệ kho bãi',
    icon: 'truck',
    image: 'factory',
    metaTitle: 'Dịch Vụ Bảo Vệ Kho Bãi, Kho Xưởng, Logistics 24/7 – TP.HCM',
    metaDescription:
      'Bảo vệ kho bãi, kho hàng, trung tâm logistics tại TP.HCM: kiểm soát dock xuất nhập, xe container, tuần tra ban đêm, chống trộm cắp. Khảo sát và báo giá miễn phí.',
    intro:
      'Kho bãi và trung tâm logistics vận hành gần như 24/7, nhiều dock xuất nhập và lượng hàng luân chuyển lớn. Đội bảo vệ kho bãi Thăng Long tập trung kiểm soát dock, đối chiếu chứng từ xuất nhập và tuần tra ban đêm – thời điểm rủi ro trộm cắp cao nhất.',
    painPoints: [
      'Hàng hóa bị rút ruột khi bốc xếp tại dock',
      'Xe lạ ra vào bãi container ban đêm',
      'Khuôn viên rộng, nhiều góc khuất camera không phủ hết',
      'Thiếu nhật ký ra vào để truy vết khi có sự cố',
    ],
    solutions: [
      { title: 'Giám sát dock xuất nhập', description: 'Bảo vệ đứng chốt tại khu dock, đối chiếu số lượng, niêm phong theo quy trình kho.' },
      { title: 'Kiểm soát xe container', description: 'Ghi nhận biển số, số container, giờ ra vào; chỉ cho xe có lệnh điều động.' },
      { title: 'Tuần tra ban đêm có ghi hình', description: 'Tuần tra theo tuyến, ghi nhận bằng ứng dụng chấm công hình ảnh có giờ – vị trí.' },
      { title: 'Phối hợp camera', description: 'Theo dõi màn hình camera, phản ứng ngay khi phát hiện bất thường.' },
    ],
    checklist: ['Khảo sát kho miễn phí', 'Quy trình kiểm soát dock riêng', 'Tuần tra có ghi hình – giờ', 'Hợp đồng linh hoạt theo mùa cao điểm'],
    relatedServices: ['bao-ve-muc-tieu-co-dinh', 'ap-tai-hang-hoa'],
    faq: [
      { question: 'Có hỗ trợ tăng người vào mùa cao điểm không?', answer: 'Có, chúng tôi bổ sung nhân sự theo mùa hoặc theo đợt hàng với thời gian báo trước ngắn.' },
      { question: 'Báo cáo tuần tra gửi cho khách hàng thế nào?', answer: 'Mỗi lượt tuần tra được ghi hình kèm giờ – vị trí, tổng hợp gửi khách theo ngày hoặc tuần.' },
    ],
  },
  {
    slug: 'bao-ve-chung-cu',
    title: 'Dịch vụ bảo vệ chung cư, khu dân cư',
    navLabel: 'Chung cư',
    keyword: 'bảo vệ chung cư',
    icon: 'building-2',
    image: 'building',
    metaTitle: 'Dịch Vụ Bảo Vệ Chung Cư, Khu Dân Cư Chuyên Nghiệp – TP.HCM',
    metaDescription:
      'Dịch vụ bảo vệ chung cư tại TP.HCM: kiểm soát người lạ, quản lý hầm xe chống mất xe, tuần tra hành lang, hỗ trợ cư dân 24/7. Nhân viên lịch sự, khảo sát miễn phí.',
    intro:
      'Một tòa chung cư hiện đại đến đâu nhưng an ninh không đảm bảo, cư dân sẽ luôn lo lắng. Dịch vụ bảo vệ chung cư của Thăng Long giải quyết đúng ba vấn đề thường gặp: người lạ ra vào không kiểm soát, mất xe tại hầm và thiếu lực lượng xử lý tình huống khẩn cấp.',
    painPoints: [
      'Người lạ, người giao hàng tự do lên tầng',
      'Mất xe, mất đồ trong hầm gửi xe',
      'Phản ánh của cư dân về thái độ bảo vệ',
      'Không có người xử lý khi có cháy, kẹt thang máy, gây rối',
    ],
    solutions: [
      { title: 'Kiểm soát sảnh & thang máy', description: 'Đăng ký khách, hướng dẫn shipper để hàng tại quầy, kiểm soát thẻ cư dân.' },
      { title: 'Quản lý hầm xe', description: 'Đối chiếu vé – biển số, tuần tra hầm định kỳ, chống mất xe và trầy xước.' },
      { title: 'Tuần tra hành lang, cầu thang', description: 'Tuần tra theo giờ, kiểm tra lối thoát hiểm, thiết bị PCCC.' },
      { title: 'Tác phong phục vụ cư dân', description: 'Nhân viên được đào tạo giao tiếp, hỗ trợ cư dân lịch sự, tận tâm.' },
    ],
    checklist: ['Phối hợp ban quản lý tòa nhà', 'Nhân sự cố định, ít thay đổi', 'Báo cáo sự cố minh bạch', 'Diễn tập PCCC cùng cư dân'],
    relatedServices: ['bao-ve-muc-tieu-co-dinh'],
    faq: [
      { question: 'Bảo vệ có kiêm quản lý giữ xe không?', answer: 'Có thể bố trí theo yêu cầu của ban quản lý, quy trình giữ xe được thống nhất trong hợp đồng.' },
      { question: 'Có thay bảo vệ nếu cư dân không hài lòng không?', answer: 'Có. Chúng tôi tiếp nhận phản ánh và thay nhân sự trong thời gian ngắn.' },
    ],
  },
  {
    slug: 'bao-ve-toa-nha-van-phong',
    title: 'Dịch vụ bảo vệ tòa nhà văn phòng',
    navLabel: 'Tòa nhà văn phòng',
    keyword: 'bảo vệ tòa nhà văn phòng',
    icon: 'building-2',
    image: 'commander',
    metaTitle: 'Dịch Vụ Bảo Vệ Tòa Nhà Văn Phòng Chuyên Nghiệp – TP.HCM',
    metaDescription:
      'Bảo vệ tòa nhà văn phòng tại TP.HCM: lễ tân an ninh, kiểm soát thẻ ra vào, quản lý bãi xe, giám sát camera. Tác phong chuẩn văn phòng hạng A. Báo giá trong 30 phút.',
    intro:
      'Bảo vệ tòa nhà văn phòng là bộ mặt đầu tiên khách hàng của bạn nhìn thấy. Thăng Long tuyển chọn nhân sự ngoại hình khá, giao tiếp tốt, đào tạo nghiệp vụ lễ tân an ninh để vừa đảm bảo an toàn vừa nâng tầm hình ảnh tòa nhà.',
    painPoints: [
      'Khách lạ đi thẳng vào khu làm việc',
      'Bảo vệ thiếu chuyên nghiệp ảnh hưởng hình ảnh doanh nghiệp',
      'Bãi xe lộn xộn giờ cao điểm',
      'Mất tài sản ngoài giờ hành chính',
    ],
    solutions: [
      { title: 'Lễ tân an ninh', description: 'Đón tiếp, đăng ký khách, cấp thẻ khách và hướng dẫn tận nơi.' },
      { title: 'Kiểm soát thẻ – camera', description: 'Vận hành cổng từ, theo dõi camera, khóa tầng ngoài giờ.' },
      { title: 'Điều phối bãi xe', description: 'Sắp xếp xe giờ cao điểm, hỗ trợ khách VIP.' },
      { title: 'Trực đêm & ngày lễ', description: 'Tuần tra các tầng, kiểm tra điện, nước, PCCC ngoài giờ.' },
    ],
    checklist: ['Đồng phục chỉn chu', 'Đào tạo giao tiếp – tiếng Anh cơ bản', 'Nhân sự dự phòng khi nghỉ đột xuất', 'Báo cáo định kỳ cho ban quản lý'],
    relatedServices: ['bao-ve-muc-tieu-co-dinh'],
    faq: [
      { question: 'Có bảo vệ biết tiếng Anh không?', answer: 'Có thể bố trí nhân sự giao tiếp tiếng Anh cơ bản cho tòa nhà có khách nước ngoài.' },
      { question: 'Có thể thuê 1 bảo vệ ca ngày không?', answer: 'Được. Chúng tôi nhận hợp đồng từ 1 chốt, 1 ca trở lên.' },
    ],
  },
  {
    slug: 'bao-ve-cong-trinh-xay-dung',
    title: 'Dịch vụ bảo vệ công trình xây dựng',
    navLabel: 'Công trình xây dựng',
    keyword: 'bảo vệ công trình xây dựng',
    icon: 'shield-check',
    image: 'teamBriefing',
    metaTitle: 'Dịch Vụ Bảo Vệ Công Trình Xây Dựng 24/7 – Chống Mất Vật Tư',
    metaDescription:
      'Bảo vệ công trình xây dựng tại TP.HCM: chống mất sắt thép, vật tư, máy móc; kiểm soát công nhân, nhà thầu; trực đêm 24/7. Hợp đồng theo tiến độ dự án, báo giá miễn phí.',
    intro:
      'Công trình xây dựng thường mở, nhiều nhà thầu phụ và vật tư để ngoài trời – rủi ro mất cắp rất cao, nhất là ban đêm. Dịch vụ bảo vệ công trình của Thăng Long bố trí chốt cổng, tuần tra vành đai và kiểm kê vật tư theo tiến độ dự án.',
    painPoints: [
      'Mất sắt thép, cáp điện, máy móc ban đêm',
      'Nhà thầu phụ, công nhân ra vào khó kiểm soát',
      'Xe chở vật tư không đối chiếu phiếu nhập',
      'Mặt bằng rộng, rào tạm dễ đột nhập',
    ],
    solutions: [
      { title: 'Chốt cổng & phiếu vật tư', description: 'Đối chiếu phiếu nhập – xuất vật tư, ghi nhận xe ra vào.' },
      { title: 'Tuần tra vành đai ban đêm', description: 'Tuần tra rào tạm, khu tập kết vật tư, máy móc.' },
      { title: 'Kiểm soát nhân sự công trường', description: 'Kiểm tra thẻ công nhân, an toàn lao động khi vào công trường.' },
      { title: 'Linh hoạt theo tiến độ', description: 'Tăng – giảm số chốt theo từng giai đoạn thi công.' },
    ],
    checklist: ['Hợp đồng theo giai đoạn dự án', 'Trực đêm 24/7', 'Nhật ký vật tư ra vào', 'Phối hợp ban chỉ huy công trường'],
    relatedServices: ['bao-ve-muc-tieu-co-dinh'],
    faq: [
      { question: 'Có nhận bảo vệ công trình nhỏ, nhà phố không?', answer: 'Có, chúng tôi nhận cả công trình nhà phố với 1 chốt trực đêm.' },
      { question: 'Có điều chỉnh số bảo vệ theo tiến độ không?', answer: 'Có, số chốt được điều chỉnh theo từng giai đoạn thi công.' },
    ],
  },
  {
    slug: 'bao-ve-truong-hoc',
    title: 'Dịch vụ bảo vệ trường học',
    navLabel: 'Trường học',
    keyword: 'bảo vệ trường học',
    icon: 'graduation-cap',
    image: 'building',
    metaTitle: 'Dịch Vụ Bảo Vệ Trường Học An Toàn, Chuyên Nghiệp – TP.HCM',
    metaDescription:
      'Dịch vụ bảo vệ trường học tại TP.HCM: điều tiết giao thông giờ đưa đón, kiểm soát người lạ, đảm bảo an toàn học sinh. Nhân viên tận tâm, kỷ luật. Khảo sát miễn phí.',
    intro:
      'Với trường học, an toàn của học sinh là trên hết. Bảo vệ trường học của Thăng Long được đào tạo riêng về điều tiết giờ đưa đón, nhận diện người lạ và ứng xử với học sinh, phụ huynh – nghiêm túc nhưng thân thiện.',
    painPoints: [
      'Ùn tắc, mất an toàn giờ đưa đón học sinh',
      'Người lạ vào trường, đón nhầm học sinh',
      'Tài sản trường bị mất ngoài giờ học',
      'Cần nhân viên có thái độ phù hợp môi trường giáo dục',
    ],
    solutions: [
      { title: 'Điều tiết giờ đưa đón', description: 'Phân luồng xe phụ huynh, hỗ trợ học sinh qua đường an toàn.' },
      { title: 'Kiểm soát người ra vào', description: 'Đăng ký khách, xác minh người đón học sinh theo quy định của trường.' },
      { title: 'Trực đêm – ngày nghỉ', description: 'Tuần tra phòng học, phòng máy, thiết bị giá trị.' },
      { title: 'Ứng xử sư phạm', description: 'Đào tạo giao tiếp với học sinh, phụ huynh, giáo viên.' },
    ],
    checklist: ['Nhân sự lý lịch rõ ràng', 'Đào tạo ứng xử với học sinh', 'Phối hợp ban giám hiệu', 'Diễn tập thoát hiểm'],
    relatedServices: ['bao-ve-muc-tieu-co-dinh'],
    faq: [
      { question: 'Bảo vệ có được kiểm tra lý lịch không?', answer: 'Có, 100% nhân sự có lý lịch rõ ràng, không tiền án tiền sự.' },
    ],
  },
  {
    slug: 'bao-ve-benh-vien',
    title: 'Dịch vụ bảo vệ bệnh viện, phòng khám',
    navLabel: 'Bệnh viện – phòng khám',
    keyword: 'bảo vệ bệnh viện',
    icon: 'shield-check',
    image: 'commander',
    metaTitle: 'Dịch Vụ Bảo Vệ Bệnh Viện, Phòng Khám Chuyên Nghiệp – TP.HCM',
    metaDescription:
      'Bảo vệ bệnh viện, phòng khám tại TP.HCM: giữ trật tự khu khám, chống gây rối, trộm cắp; hỗ trợ người bệnh; quản lý bãi xe. Trực 24/7, báo giá miễn phí.',
    intro:
      'Bệnh viện đông người, áp lực cao và dễ phát sinh xung đột. Đội bảo vệ bệnh viện của Thăng Long được huấn luyện xử lý tình huống gây rối mềm mỏng, hỗ trợ người bệnh và giữ trật tự khu khám, khu cấp cứu.',
    painPoints: [
      'Gây rối, hành hung nhân viên y tế',
      'Trộm cắp tài sản người bệnh',
      'Bãi xe quá tải, lộn xộn',
      'Cò mồi, người bán hàng rong',
    ],
    solutions: [
      { title: 'Giữ trật tự khu khám, cấp cứu', description: 'Phân luồng người bệnh, ngăn chặn gây rối, bảo vệ nhân viên y tế.' },
      { title: 'Chống trộm cắp, cò mồi', description: 'Tuần tra hành lang, nhận diện đối tượng khả nghi.' },
      { title: 'Quản lý bãi xe', description: 'Sắp xếp xe, hỗ trợ xe cấp cứu ưu tiên.' },
      { title: 'Hỗ trợ người bệnh', description: 'Hướng dẫn, hỗ trợ người già, người khuyết tật.' },
    ],
    checklist: ['Trực 24/7 cả khu cấp cứu', 'Xử lý tình huống mềm mỏng', 'Phối hợp an ninh bệnh viện', 'Báo cáo sự cố ngay'],
    relatedServices: ['bao-ve-muc-tieu-co-dinh'],
    faq: [{ question: 'Có nhận bảo vệ phòng khám tư nhỏ không?', answer: 'Có, từ 1 chốt ca ngày hoặc 24/7 tùy nhu cầu.' }],
  },
  {
    slug: 'bao-ve-nha-hang-khach-san',
    title: 'Dịch vụ bảo vệ nhà hàng, khách sạn',
    navLabel: 'Nhà hàng – khách sạn',
    keyword: 'bảo vệ nhà hàng',
    icon: 'user-check',
    image: 'event',
    metaTitle: 'Dịch Vụ Bảo Vệ Nhà Hàng, Khách Sạn, Quán Ăn – TP.HCM',
    metaDescription:
      'Thuê bảo vệ nhà hàng, khách sạn, quán ăn tại TP.HCM: giữ xe, đón khách, giữ trật tự, xử lý khách say xỉn gây rối. Linh hoạt theo ca tối – cuối tuần. Báo giá trong 30 phút.',
    intro:
      'Nhà hàng, quán ăn và khách sạn cần bảo vệ vừa giữ xe, đón khách lịch sự vừa xử lý được tình huống khách say xỉn, gây rối. Thăng Long cung cấp bảo vệ theo ca tối, cuối tuần hoặc 24/7, tác phong phục vụ chuẩn ngành dịch vụ.',
    painPoints: [
      'Mất xe, nhầm xe của khách',
      'Khách say xỉn, gây rối ảnh hưởng khách khác',
      'Cần người đón khách, giữ xe giờ cao điểm',
      'Khách sạn cần an ninh sảnh, hành lang 24/7',
    ],
    solutions: [
      { title: 'Giữ xe – đón khách', description: 'Sắp xếp xe, phát vé, mở cửa đón khách lịch sự.' },
      { title: 'Xử lý gây rối', description: 'Can thiệp kịp thời, mềm mỏng, giữ uy tín cho nhà hàng.' },
      { title: 'An ninh sảnh khách sạn', description: 'Kiểm soát ra vào, tuần tra hành lang, hỗ trợ khách lưu trú.' },
      { title: 'Linh hoạt theo ca', description: 'Thuê theo ca tối, cuối tuần, mùa lễ tết.' },
    ],
    checklist: ['Tác phong phục vụ chuẩn dịch vụ', 'Thuê theo ca linh hoạt', 'Đồng phục lịch sự', 'Nhân sự dự phòng'],
    relatedServices: ['bao-ve-muc-tieu-co-dinh', 'bao-ve-su-kien'],
    faq: [
      { question: 'Có thuê bảo vệ chỉ ca tối được không?', answer: 'Được, nhiều nhà hàng thuê ca tối 17h–23h hoặc cuối tuần.' },
      { question: 'Bảo vệ có giữ xe cho khách không?', answer: 'Có, bảo vệ đảm nhận giữ xe, phát vé và sắp xếp xe cho khách.' },
    ],
  },
]
