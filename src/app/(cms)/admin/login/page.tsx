import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { getAdminUser } from '@/admin/server'
import { getPayloadClient } from '@/lib/data'
import { LoginForm } from './LoginForm'

export const metadata: Metadata = { title: 'Đăng nhập' }
export const dynamic = 'force-dynamic'

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  if (await getAdminUser()) redirect('/admin')
  const { next } = await searchParams
  // Hệ thống chưa có tài khoản nào → cho tạo tài khoản quản trị đầu tiên
  let firstUser = false
  try {
    const payload = await getPayloadClient()
    firstUser = (await payload.count({ collection: 'users', overrideAccess: true })).totalDocs === 0
  } catch {
    // không kết nối được DB – form vẫn hiện, lỗi sẽ báo khi đăng nhập
  }
  return (
    <main className="flex min-h-screen items-center justify-center p-4 md:p-8">
      <section className="w-full max-w-[440px] overflow-hidden rounded-card border border-line bg-card shadow-card">
        <div className="h-1 w-full bg-brand-red" />
        <div className="flex flex-col gap-6 p-6 md:p-8">
          <div className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/logo-512.png" alt="" className="size-11 object-contain" />
            <div className="flex flex-col">
              <span className="text-label font-semibold tracking-tight uppercase">Bảo Vệ Thăng Long</span>
              <span className="text-small text-muted">Hệ thống quản lý nội dung</span>
            </div>
          </div>
          <div className="flex flex-col gap-1">
            <h1 className="text-h1 font-bold">{firstUser ? 'Tạo tài khoản quản trị' : 'Đăng nhập trang quản trị'}</h1>
            <p className="text-body text-muted">
              {firstUser
                ? 'Hệ thống chưa có tài khoản nào. Tạo tài khoản quản trị đầu tiên để bắt đầu.'
                : 'Nhập thông tin tài khoản để cập nhật nội dung website.'}
            </p>
          </div>
          <LoginForm next={next?.startsWith('/admin') ? next : '/admin'} firstUser={firstUser} />
        </div>
      </section>
    </main>
  )
}
