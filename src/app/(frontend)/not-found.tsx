import { ShieldAlert } from 'lucide-react'
import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[60vh] flex-col items-center justify-center gap-5 py-16 text-center">
      <ShieldAlert className="size-16 text-accent" aria-hidden />
      <p className="text-label-md font-semibold tracking-widest text-muted">LỖI 404</p>
      <h1 className="heading-xl">Không tìm thấy trang</h1>
      <p className="max-w-md text-body text-muted">Trang bạn tìm có thể đã được đổi tên hoặc không còn tồn tại.</p>
      <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
        <Link href="/" className="btn-primary">
          Về trang chủ
        </Link>
        <Link href="/dich-vu" className="btn-outline">
          Xem dịch vụ
        </Link>
      </div>
    </section>
  )
}
