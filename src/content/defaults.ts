/**
 * Nội dung khởi tạo: dùng để seed database và làm dữ liệu dự phòng khi DB chưa có dữ liệu.
 * ⚠️ Số liệu, dự án, nhận xét là DỮ LIỆU MẪU – cần thay bằng thông tin thật trước khi ra mắt.
 */
import type { ImgKey } from '@/lib/images'

export type DefaultService = {
  slug: string
  title: string
  icon: string
  image: ImgKey
  shortDescription: string
  intro: string
  audiences: string[]
  scope: string[]
  process: { title: string; description: string }[]
  equipment: string[]
  standards: { value: string; label: string }[]
  pricingFactors: { title: string; description: string }[]
  faq: { question: string; answer: string }[]
}

const commonProcess = [
  { title: 'Tiếp nhận yêu cầu', description: 'Ghi nhận nhu cầu qua hotline, Zalo hoặc form báo giá trong vòng 30 phút.' },
  { title: 'Khảo sát miễn phí', description: 'Chuyên viên an ninh đến tận nơi đánh giá rủi ro, sơ đồ mục tiêu và điểm trọng yếu.' },
  { title: 'Đề xuất phương án & báo giá', description: 'Lập phương án bố trí chốt, ca trực, thiết bị và báo giá minh bạch.' },
  { title: 'Triển khai & giám sát', description: 'Bàn giao nhân sự trong 24–48h, tổ cơ động kiểm tra đột xuất và báo cáo định kỳ.' },
]

const commonFactors = [
  { title: 'Số chốt bảo vệ', description: 'Số vị trí cần bố trí nhân sự cùng lúc.' },
  { title: 'Số ca mỗi ngày', description: '1 ca (8–12h), 2 ca hoặc 3 ca trực 24/7.' },
  { title: 'Khu vực', description: 'Nội thành, ngoại thành hoặc các tỉnh lân cận TP.HCM.' },
  { title: 'Thời hạn hợp đồng', description: 'Hợp đồng dài hạn được ưu đãi chi phí tốt hơn.' },
]

export const DEFAULT_SERVICES: DefaultService[] = [
  {
    slug: 'bao-ve-muc-tieu-co-dinh',
    title: 'Bảo vệ mục tiêu cố định',
    icon: 'building-2',
    image: 'fixedSite',
    shortDescription:
      'Kiểm soát ra vào, tuần tra 24/7 và bảo vệ an toàn tài sản cho tòa nhà văn phòng, nhà máy, kho bãi.',
    intro:
      'Giải pháp bảo vệ trọn gói cho các mục tiêu hoạt động liên tục: từ kiểm soát người và phương tiện ra vào, tuần tra theo tuyến, đến ứng phó sự cố cháy nổ – trộm cắp. Mỗi mục tiêu đều có phương án bảo vệ riêng được xây dựng sau khảo sát thực tế.',
    audiences: ['Nhà máy – KCN', 'Kho hàng', 'Tòa nhà văn phòng', 'Chung cư', 'Nhà hàng', 'Trường học', 'Bệnh viện', 'Công trình xây dựng'],
    scope: [
      'Kiểm soát người, phương tiện và hàng hóa ra vào; ghi sổ trực đầy đủ',
      'Tuần tra theo tuyến và thời gian quy định, quét điểm tuần tra QR',
      'Giám sát camera an ninh, phát hiện và ngăn chặn hành vi xâm nhập',
      'Hướng dẫn, giữ gìn trật tự khu vực sảnh, bãi xe',
      'Phối hợp PCCC, sơ cấp cứu ban đầu và xử lý tình huống khẩn cấp',
      'Báo cáo ca trực, sự cố cho khách hàng theo ngày/tuần',
    ],
    process: commonProcess,
    equipment: ['Bộ đàm', 'Đèn pin chiếu xa', 'Gậy cao su', 'Máy chấm tuần tra', 'Camera giám sát', 'Áo phản quang'],
    standards: [
      { value: '1m65+', label: 'Chiều cao tối thiểu' },
      { value: '20–45', label: 'Độ tuổi' },
      { value: '100%', label: 'Có chứng chỉ nghiệp vụ' },
      { value: '0', label: 'Tiền án, tiền sự' },
    ],
    pricingFactors: commonFactors,
    faq: [
      {
        question: 'Bao lâu sau khi ký hợp đồng thì có bảo vệ?',
        answer: 'Thông thường chúng tôi bàn giao nhân sự trong 24–48 giờ; trường hợp gấp có thể bố trí trong ngày.',
      },
      {
        question: 'Nếu bảo vệ nghỉ đột xuất thì sao?',
        answer: 'Tổ cơ động luôn có nhân sự dự phòng, đảm bảo mục tiêu không bao giờ bị bỏ trống.',
      },
      {
        question: 'Công ty có chịu trách nhiệm khi xảy ra mất mát không?',
        answer:
          'Có. Chúng tôi có bảo hiểm trách nhiệm nghề nghiệp; trách nhiệm bồi thường được ghi rõ trong hợp đồng.',
      },
      {
        question: 'Có được thay đổi số chốt, số ca trong thời gian hợp đồng?',
        answer: 'Hoàn toàn được, khách hàng chỉ cần báo trước để chúng tôi điều chỉnh phương án và chi phí.',
      },
    ],
  },
  {
    slug: 'bao-ve-su-kien',
    title: 'Bảo vệ sự kiện',
    icon: 'calendar-check',
    image: 'event',
    shortDescription:
      'Điều phối luồng khách, kiểm soát vé và đảm bảo an ninh trật tự cho hội nghị, triển lãm, đại nhạc hội.',
    intro:
      'Đội ngũ bảo vệ sự kiện được huấn luyện chuyên biệt về kiểm soát đám đông, an ninh khu vực sân khấu – hậu trường và phối hợp với ban tổ chức, cơ quan chức năng.',
    audiences: ['Hội nghị – hội thảo', 'Khai trương', 'Triển lãm – hội chợ', 'Liveshow – đại nhạc hội', 'Lễ ra mắt sản phẩm'],
    scope: [
      'Lập phương án an ninh, sơ đồ chốt và luồng di chuyển',
      'Kiểm soát vé, soi chiếu, kiểm tra an ninh cổng vào',
      'Điều tiết đám đông, giữ trật tự khu vực sân khấu và hậu trường',
      'Bảo vệ khách mời VIP, nghệ sĩ, tài sản sự kiện',
      'Phối hợp y tế, PCCC và lực lượng chức năng',
    ],
    process: commonProcess,
    equipment: ['Bộ đàm', 'Máy dò kim loại cầm tay', 'Rào chắn', 'Đèn pin', 'Áo phản quang'],
    standards: [
      { value: '1m68+', label: 'Chiều cao' },
      { value: '50–500', label: 'Nhân sự mỗi sự kiện' },
      { value: '100%', label: 'Đồng phục chỉn chu' },
      { value: '24h', label: 'Huy động nhanh' },
    ],
    pricingFactors: [
      { title: 'Quy mô khách', description: 'Số lượng khách dự kiến và diện tích khu vực.' },
      { title: 'Thời lượng', description: 'Số giờ hoặc số ngày diễn ra sự kiện.' },
      { title: 'Mức độ an ninh', description: 'Có khách VIP, nghệ sĩ hay yêu cầu soi chiếu.' },
      { title: 'Địa điểm', description: 'Trong nhà, ngoài trời, nội thành hay tỉnh.' },
    ],
    faq: [
      {
        question: 'Cần đặt trước bao lâu cho một sự kiện lớn?',
        answer: 'Nên liên hệ trước 5–7 ngày để khảo sát và lên phương án; sự kiện nhỏ có thể huy động trong 24h.',
      },
      { question: 'Có cung cấp máy soi chiếu không?', answer: 'Có, theo yêu cầu và quy mô sự kiện.' },
    ],
  },
  {
    slug: 'ap-tai-hang-hoa',
    title: 'Áp tải hàng hóa',
    icon: 'truck',
    image: 'escort',
    shortDescription:
      'Hộ tống hàng hóa, tài sản giá trị cao và hồ sơ quan trọng an toàn trên mọi cung đường.',
    intro:
      'Dịch vụ áp tải theo chuyến, theo ngày hoặc theo tuyến cố định, đảm bảo hàng hóa đến nơi an toàn, đúng thời gian với lộ trình được giám sát liên tục.',
    audiences: ['Hàng hóa giá trị cao', 'Tiền mặt – giấy tờ có giá', 'Máy móc thiết bị', 'Hồ sơ quan trọng'],
    scope: [
      'Khảo sát lộ trình, đánh giá rủi ro trước chuyến đi',
      'Áp tải bằng xe chuyên dụng hoặc đi kèm phương tiện của khách',
      'Liên lạc, báo cáo vị trí liên tục với trung tâm chỉ huy',
      'Giám sát bốc dỡ, bàn giao hàng hóa có biên bản',
    ],
    process: commonProcess,
    equipment: ['Bộ đàm', 'Định vị GPS', 'Công cụ hỗ trợ', 'Camera hành trình'],
    standards: [
      { value: '3+ năm', label: 'Kinh nghiệm áp tải' },
      { value: '24/7', label: 'Giám sát hành trình' },
      { value: '100%', label: 'Có biên bản bàn giao' },
      { value: '0', label: 'Sự cố mất mát' },
    ],
    pricingFactors: [
      { title: 'Quãng đường', description: 'Nội thành, liên tỉnh hoặc tuyến dài.' },
      { title: 'Giá trị hàng', description: 'Ảnh hưởng số nhân sự và phương án áp tải.' },
      { title: 'Tần suất', description: 'Theo chuyến, theo ngày hay tuyến cố định.' },
      { title: 'Phương tiện', description: 'Xe của khách hay xe chuyên dụng.' },
    ],
    faq: [{ question: 'Có áp tải đi tỉnh không?', answer: 'Có, chúng tôi nhận áp tải liên tỉnh trên toàn khu vực phía Nam.' }],
  },
  {
    slug: 'bao-ve-ngan-hang',
    title: 'Bảo vệ ngân hàng',
    icon: 'landmark',
    image: 'bank',
    shortDescription:
      'Bảo vệ phòng giao dịch, kho quỹ và hệ thống ATM theo tiêu chuẩn an ninh của tổ chức tài chính.',
    intro:
      'Nhân sự được tuyển chọn và đào tạo riêng cho môi trường ngân hàng: tác phong chuẩn mực, thành thạo quy trình kiểm soát, nhận diện hành vi đáng ngờ và phối hợp xử lý tình huống cướp giật.',
    audiences: ['Phòng giao dịch', 'Chi nhánh ngân hàng', 'Công ty tài chính', 'Hệ thống ATM'],
    scope: [
      'Đón tiếp, hướng dẫn khách hàng, giữ trật tự sảnh giao dịch',
      'Kiểm soát ra vào khu vực kho quỹ, hỗ trợ tiếp quỹ',
      'Giám sát ATM, phát hiện thiết bị skimming',
      'Phối hợp xử lý tình huống khẩn cấp theo kịch bản',
    ],
    process: commonProcess,
    equipment: ['Bộ đàm', 'Gậy cao su', 'Bình xịt hơi cay (theo quy định)', 'Camera'],
    standards: [
      { value: '1m68+', label: 'Chiều cao' },
      { value: '12/12', label: 'Tốt nghiệp THPT' },
      { value: '100%', label: 'Lý lịch rõ ràng' },
      { value: 'Định kỳ', label: 'Diễn tập tình huống' },
    ],
    pricingFactors: commonFactors,
    faq: [
      {
        question: 'Bảo vệ ngân hàng có được đào tạo riêng không?',
        answer: 'Có, ngoài chương trình chuẩn, nhân sự được huấn luyện thêm quy trình nghiệp vụ ngân hàng.',
      },
    ],
  },
  {
    slug: 'bao-ve-yeu-nhan-vip',
    title: 'Bảo vệ yếu nhân – VIP',
    icon: 'user-check',
    image: 'vip',
    shortDescription: 'Vệ sĩ 3in1 (bảo vệ – vệ sĩ – tài xế riêng) cho lãnh đạo doanh nghiệp, nghệ sĩ, khách VIP – kín đáo và an toàn tuyệt đối.',
    intro:
      'Đội ngũ vệ sĩ có thể lực tốt, võ thuật, kỹ năng lái xe an toàn và xử lý tình huống, phục vụ theo giờ hoặc theo ngày với nguyên tắc bảo mật thông tin tuyệt đối.',
    audiences: ['Lãnh đạo doanh nghiệp', 'Nghệ sĩ – người nổi tiếng', 'Khách quốc tế', 'Gia đình'],
    scope: [
      'Lập kế hoạch lộ trình, khảo sát địa điểm trước',
      'Hộ tống sát thân, bảo vệ vòng ngoài',
      'Kiểm soát tiếp cận, ngăn đám đông, báo chí',
      'Lái xe an toàn, sơ cứu y tế',
    ],
    process: commonProcess,
    equipment: ['Bộ đàm tai nghe ẩn', 'Xe chuyên dụng', 'Bộ sơ cứu'],
    standards: [
      { value: '1m75+', label: 'Chiều cao' },
      { value: 'Đai đen', label: 'Võ thuật' },
      { value: 'Tiếng Anh', label: 'Giao tiếp cơ bản' },
      { value: 'NDA', label: 'Cam kết bảo mật' },
    ],
    pricingFactors: [
      { title: 'Số vệ sĩ', description: '1 vệ sĩ hoặc đội hình nhiều lớp.' },
      { title: 'Thời gian', description: 'Theo giờ, theo ngày hoặc theo tháng.' },
      { title: 'Lộ trình', description: 'Nội thành, liên tỉnh hoặc quốc tế.' },
      { title: 'Yêu cầu đặc biệt', description: 'Xe, ngoại ngữ, trang phục.' },
    ],
    faq: [{ question: 'Có thuê vệ sĩ theo giờ được không?', answer: 'Có, tối thiểu 4 giờ cho mỗi lần phục vụ.' }],
  },
  {
    slug: 'dao-tao-nghiep-vu-bao-ve',
    title: 'Đào tạo nghiệp vụ bảo vệ',
    icon: 'graduation-cap',
    image: 'training',
    shortDescription:
      'Huấn luyện tác phong, tuần tra, xử lý tình huống, PCCC và sơ cấp cứu cho đội bảo vệ nội bộ doanh nghiệp.',
    intro:
      'Chương trình đào tạo theo chuẩn của Bộ Công an, giáo trình thực hành nhiều, có thể tổ chức tại doanh nghiệp. Học viên hoàn thành được cấp chứng chỉ.',
    audiences: ['Đội bảo vệ nội bộ', 'Tổ PCCC cơ sở', 'Nhân viên lễ tân – an ninh', 'Quản lý tòa nhà'],
    scope: [
      'Tác phong, lễ tiết, giao tiếp chuyên nghiệp',
      'Nghiệp vụ tuần tra, canh gác, kiểm soát ra vào',
      'Xử lý tình huống: trộm cắp, gây rối, cháy nổ',
      'Phòng cháy chữa cháy và cứu nạn cứu hộ',
      'Sơ cấp cứu ban đầu',
    ],
    process: [
      { title: 'Đánh giá nhu cầu', description: 'Khảo sát trình độ và mục tiêu đào tạo.' },
      { title: 'Thiết kế chương trình', description: 'Xây dựng giáo trình phù hợp doanh nghiệp.' },
      { title: 'Huấn luyện', description: 'Lý thuyết kết hợp thực hành, diễn tập.' },
      { title: 'Kiểm tra & cấp chứng chỉ', description: 'Đánh giá cuối khóa và cấp chứng chỉ.' },
    ],
    equipment: ['Phòng học', 'Mô hình PCCC', 'Dụng cụ sơ cứu', 'Sân tập'],
    standards: [
      { value: '15+', label: 'Năm kinh nghiệm giảng dạy' },
      { value: '70%', label: 'Thời lượng thực hành' },
      { value: 'Chuẩn', label: 'Bộ Công an' },
      { value: 'Có', label: 'Chứng chỉ' },
    ],
    pricingFactors: [
      { title: 'Số học viên', description: 'Theo lớp hoặc theo người.' },
      { title: 'Nội dung', description: 'Số chuyên đề đào tạo.' },
      { title: 'Địa điểm', description: 'Tại trung tâm hoặc tại doanh nghiệp.' },
      { title: 'Thời lượng', description: 'Số buổi học.' },
    ],
    faq: [{ question: 'Có tổ chức đào tạo tại doanh nghiệp không?', answer: 'Có, giảng viên đến tận nơi theo lịch của doanh nghiệp.' }],
  },
]

// Dự án thật (có ảnh trên fanpage / web cũ). Ảnh chi tiết nhập bằng scripts/import-photos.ts
const projectBase = { metrics: [] as { value: string; label: string }[], guards: undefined as number | undefined, duration: undefined as string | undefined }
export const DEFAULT_PROJECTS = [
  {
    ...projectBase,
    slug: 'su-kien-ra-mat-airo-van-hanh-mall',
    title: 'Sự kiện ra mắt AIRO – Vạn Hạnh Mall',
    category: 'su-kien',
    location: 'Vạn Hạnh Mall, TP.HCM',
    schedule: 'Sự kiện',
    year: 2026,
    image: 'event' as ImgKey,
    excerpt: 'Bảo vệ an ninh, kiểm soát lối thảm đỏ và khu vực cửa hàng trong sự kiện ra mắt AIRO.',
    challenge: 'Sự kiện ra mắt tại trung tâm thương mại đông khách, cần giữ lối đi thảm đỏ thông thoáng và an toàn cho khách mời.',
    solution: 'Bố trí đội hình bảo vệ đồng phục tại cổng, dọc lối thảm đỏ và trong khu vực cửa hàng.',
    result: undefined as string | undefined,
  },
  {
    ...projectBase,
    slug: 'su-kien-cong-nghe-z-tech-unite',
    title: 'Sự kiện công nghệ Z-Tech Unite',
    category: 'su-kien',
    location: 'Đông Hòa, TP.HCM',
    schedule: 'Sự kiện',
    year: 2026,
    image: 'event' as ImgKey,
    excerpt: 'Đội bảo vệ đồng phục trực khu triển lãm công nghệ, kiểm soát gian hàng và luồng khách.',
    challenge: 'Khu triển lãm nhiều gian hàng thiết bị công nghệ giá trị cao, lượng khách tham quan lớn.',
    solution: 'Phân chốt theo từng khu gian hàng, phối hợp ban tổ chức điều phối luồng khách.',
    result: undefined as string | undefined,
  },
  {
    ...projectBase,
    slug: 'bao-ve-kho-van-khu-cong-nghiep',
    title: 'Bảo vệ kho vận – khu công nghiệp',
    category: 'nha-may',
    location: 'TP.HCM',
    schedule: '24/7',
    year: 2026,
    image: 'factory' as ImgKey,
    excerpt: 'Khảo sát, bố trí chốt và tuần tra 24/7 cho kho vận, nhà xưởng trong khu công nghiệp.',
    challenge: 'Khuôn viên rộng, nhiều dock xuất nhập hàng và lượng xe tải ra vào liên tục.',
    solution: 'Khảo sát thực địa, bố trí chốt kiểm soát cổng, tuần tra khu dock và giao ban đầu ca.',
    result: undefined as string | undefined,
  },
]

export const DEFAULT_TESTIMONIALS = [
  {
    name: 'Bà Nguyễn Thảo Vy',
    position: 'Giám đốc Hành chính',
    company: 'Công ty Sản xuất (dữ liệu mẫu)',
    content:
      'Đội bảo vệ làm việc rất kỷ luật, báo cáo đầy đủ mỗi ngày. Từ khi hợp tác, nhà máy chúng tôi không còn tình trạng thất thoát.',
  },
  {
    name: 'Ông Lê Quốc Bảo',
    position: 'Trưởng ban tổ chức',
    company: 'Công ty Sự kiện (dữ liệu mẫu)',
    content: 'Huy động 60 bảo vệ chỉ trong 24 giờ cho triển lãm, phương án rõ ràng, phối hợp nhịp nhàng. Rất chuyên nghiệp.',
  },
  {
    name: 'Ông Nguyễn Minh Tuấn',
    position: 'Quản lý tòa nhà',
    company: 'Tòa nhà Văn phòng (dữ liệu mẫu)',
    content: 'Bảo vệ lịch sự, tác phong chuẩn. Có sự cố là tổ cơ động có mặt rất nhanh, chúng tôi hoàn toàn yên tâm.',
  },
]

export const DEFAULT_JOBS = [
  {
    slug: 'nhan-vien-bao-ve-nha-may',
    title: 'Nhân viên bảo vệ nhà máy',
    location: 'TP. Thủ Đức, TP.HCM',
    type: 'chinh-thuc',
    quantity: 20,
    salaryMin: 8,
    salaryMax: 10,
    summary: 'Bảo vệ nhà máy sản xuất, làm việc theo ca, có chỗ ở cho nhân viên ở xa.',
    responsibilities: [
      'Kiểm soát người, phương tiện ra vào nhà máy',
      'Tuần tra theo tuyến, ghi sổ trực',
      'Phối hợp xử lý sự cố, PCCC',
    ],
    requirements: ['Nam, 20–45 tuổi, cao từ 1m65', 'Sức khỏe tốt, không tiền án tiền sự', 'Chưa có kinh nghiệm sẽ được đào tạo'],
    benefits: ['Lương 8–10 triệu/tháng + thưởng', 'BHXH, BHYT, bảo hiểm tai nạn 24/7', 'Hỗ trợ chỗ ở, đồng phục miễn phí'],
  },
  {
    slug: 'nhan-vien-bao-ve-toa-nha-van-phong',
    title: 'Nhân viên bảo vệ tòa nhà văn phòng',
    location: 'Quận 1, TP.HCM',
    type: 'chinh-thuc',
    quantity: 10,
    salaryMin: 8.5,
    salaryMax: 11,
    summary: 'Làm việc tại tòa nhà văn phòng hạng A, môi trường chuyên nghiệp.',
    responsibilities: ['Đón tiếp, hướng dẫn khách', 'Kiểm soát thẻ ra vào, bãi xe', 'Giám sát camera'],
    requirements: ['Nam/Nữ 20–40 tuổi, ngoại hình khá', 'Giao tiếp tốt, ưu tiên biết tiếng Anh cơ bản'],
    benefits: ['Lương 8,5–11 triệu/tháng', 'Thưởng lễ tết, tháng 13', 'Đào tạo có chứng chỉ'],
  },
  {
    slug: 'bao-ve-su-kien-thoi-vu',
    title: 'Bảo vệ sự kiện (thời vụ)',
    location: 'TP.HCM',
    type: 'su-kien',
    quantity: 50,
    salaryText: '350.000 – 500.000đ/ca',
    summary: 'Làm theo sự kiện cuối tuần, phù hợp sinh viên, người cần thêm thu nhập.',
    responsibilities: ['Kiểm soát vé, giữ trật tự sự kiện', 'Hướng dẫn khách'],
    requirements: ['Nam 18–35 tuổi, cao từ 1m68', 'Có thể làm cuối tuần'],
    benefits: ['Nhận lương ngay sau sự kiện', 'Được hỗ trợ ăn uống'],
  },
]

export const DEFAULT_POSTS = [
  {
    slug: 'dien-tap-pccc-dinh-ky-tai-khu-cong-nghiep',
    title: 'Diễn tập PCCC & cứu hộ định kỳ tại các khu công nghiệp TP.HCM',
    category: 'tin-cong-ty',
    image: 'fire' as ImgKey,
    excerpt:
      'Đội ngũ Bảo Vệ Thăng Long phối hợp cùng các doanh nghiệp tổ chức diễn tập phòng cháy chữa cháy định kỳ, nâng cao khả năng ứng phó sự cố.',
    paragraphs: [
      'Nhằm nâng cao kỹ năng ứng phó với sự cố cháy nổ, Bảo Vệ Thăng Long đã phối hợp cùng ban quản lý các khu công nghiệp tổ chức buổi diễn tập PCCC và cứu nạn cứu hộ.',
      'Nội dung diễn tập gồm: báo động, sơ tán người lao động, sử dụng bình chữa cháy, lăng vòi và sơ cấp cứu nạn nhân.',
      'Hoạt động diễn tập được tổ chức định kỳ 6 tháng/lần tại tất cả các mục tiêu nhà máy do công ty bảo vệ.',
    ],
  },
  {
    slug: 'ung-dung-tuan-tra-qr-bao-cao-thoi-gian-thuc',
    title: 'Ứng dụng tuần tra QR & báo cáo thời gian thực cho doanh nghiệp',
    category: 'kien-thuc-an-ninh',
    image: 'gate' as ImgKey,
    excerpt: 'Công nghệ tuần tra bằng mã QR giúp khách hàng theo dõi minh bạch hoạt động của đội bảo vệ theo thời gian thực.',
    paragraphs: [
      'Thay cho sổ tuần tra giấy, mỗi điểm tuần tra được gắn một mã QR. Bảo vệ quét mã khi đi qua, hệ thống ghi nhận thời gian và vị trí.',
      'Khách hàng có thể xem báo cáo tuần tra, sự cố kèm hình ảnh ngay trên điện thoại.',
    ],
  },
  {
    slug: 'hoan-thanh-khoa-boi-duong-chi-huy-muc-tieu',
    title: 'Hoàn thành khóa bồi dưỡng chỉ huy mục tiêu chuẩn ISO 9001',
    category: 'tin-cong-ty',
    image: 'drill' as ImgKey,
    excerpt: 'Khóa bồi dưỡng dành cho đội ngũ chỉ huy mục tiêu với các chuyên đề quản lý ca trực, xử lý tình huống và báo cáo.',
    paragraphs: [
      'Khóa học kéo dài 2 tuần với sự tham gia của hơn 40 chỉ huy mục tiêu.',
      'Học viên hoàn thành khóa học được cấp chứng nhận và áp dụng ngay quy trình quản lý mới tại mục tiêu.',
    ],
  },
]

export const DEFAULT_CATEGORIES = [
  { slug: 'tin-cong-ty', title: 'Tin công ty' },
  { slug: 'kien-thuc-an-ninh', title: 'Kiến thức an ninh' },
  { slug: 'tuyen-dung', title: 'Tuyển dụng' },
]

export const DEFAULT_STATS = [
  { value: '15+', label: 'Năm kinh nghiệm' },
  { value: '2.000+', label: 'Nhân sự' },
  { value: '1.000+', label: 'Khách hàng' },
  { value: '100%', label: 'Đề xuất trên Facebook' },
]
