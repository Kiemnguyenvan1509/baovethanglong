import type { Metadata } from 'next'
import { PageHero } from '@/components/ui'
import { getSettings } from '@/lib/data'
import { formatPhone } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Chính sách bảo mật dữ liệu cá nhân',
  alternates: { canonical: '/chinh-sach-bao-mat' },
}

export const revalidate = 3600

export default async function PrivacyPage() {
  const s = await getSettings()
  return (
    <>
      <PageHero title="Chính sách bảo mật dữ liệu cá nhân" crumbs={[{ label: 'Chính sách bảo mật' }]} />
      <div className="container-x max-w-[880px] py-10 md:py-16">
        <div className="prose-content">
          <p>
            {s.legalName} (“chúng tôi”) tôn trọng và bảo vệ dữ liệu cá nhân của khách hàng và ứng viên theo Nghị định 13/2023/NĐ-CP về bảo vệ dữ
            liệu cá nhân. Chính sách này giải thích chúng tôi thu thập, sử dụng và bảo vệ thông tin của bạn như thế nào.
          </p>
          <h2>1. Dữ liệu chúng tôi thu thập</h2>
          <ul>
            <li>Khi gửi yêu cầu báo giá / liên hệ: họ tên, số điện thoại, email, tên công ty, địa chỉ mục tiêu và nội dung yêu cầu.</li>
            <li>Khi ứng tuyển: họ tên, năm sinh, số điện thoại, khu vực, chiều cao, cân nặng và file CV bạn tải lên.</li>
            <li>Dữ liệu kỹ thuật: trang bạn gửi form, nguồn truy cập (UTM, mã nhấp quảng cáo) để đo lường hiệu quả quảng cáo.</li>
            <li>
              Cookie và công cụ đo lường của bên thứ ba (Google Analytics, Google Ads, Facebook Pixel) ghi nhận lượt truy cập, lượt bấm gọi
              và gửi form. Bạn có thể chặn cookie trong cài đặt trình duyệt.
            </li>
          </ul>
          <h2>2. Mục đích sử dụng</h2>
          <ul>
            <li>Liên hệ tư vấn, khảo sát và báo giá dịch vụ theo yêu cầu của bạn.</li>
            <li>Xét tuyển, liên hệ phỏng vấn đối với ứng viên.</li>
            <li>Chúng tôi không bán, cho thuê hay chia sẻ dữ liệu cá nhân cho bên thứ ba vì mục đích quảng cáo.</li>
          </ul>
          <h2>3. Lưu trữ và bảo mật</h2>
          <ul>
            <li>Dữ liệu được lưu trên máy chủ có mã hóa kết nối (HTTPS); chỉ nhân sự được phân quyền mới truy cập được.</li>
            <li>Yêu cầu báo giá được lưu tối đa 24 tháng; hồ sơ ứng viên không trúng tuyển được xóa sau 12 tháng.</li>
          </ul>
          <h2>4. Quyền của bạn</h2>
          <p>
            Bạn có quyền yêu cầu xem, chỉnh sửa hoặc xóa dữ liệu cá nhân của mình, hoặc rút lại sự đồng ý bất cứ lúc nào bằng cách liên hệ email{' '}
            <a href={`mailto:${s.email}`}>{s.email}</a> hoặc hotline {formatPhone(s.hotlines[0])}.
          </p>
          <h2>5. Liên hệ</h2>
          <p>
            {s.legalName}
            <br />
            Địa chỉ: {s.address}
          </p>
        </div>
      </div>
    </>
  )
}
