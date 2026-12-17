import { postgresAdapter } from '@payloadcms/db-postgres'
import { nodemailerAdapter } from '@payloadcms/email-nodemailer'
import { seoPlugin } from '@payloadcms/plugin-seo'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import { vi } from '@payloadcms/translations/languages/vi'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { Applications } from './collections/Applications'
import { Categories } from './collections/Categories'
import { Clients } from './collections/Clients'
import { Industries } from './collections/Industries'
import { CvFiles } from './collections/CvFiles'
import { Jobs } from './collections/Jobs'
import { Media } from './collections/Media'
import { Posts } from './collections/Posts'
import { Projects } from './collections/Projects'
import { QuoteRequests } from './collections/QuoteRequests'
import { Services } from './collections/Services'
import { Testimonials } from './collections/Testimonials'
import { Users } from './collections/Users'
import { SiteSettings } from './globals/SiteSettings'
import { migrations } from './migrations'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

const smtpConfigured = Boolean(process.env.SMTP_HOST)

export default buildConfig({
  serverURL: process.env.NEXT_PUBLIC_SITE_URL || '',
  // Giao diện admin mặc định của Payload đã gỡ – trang quản trị tự viết nằm ở app/(cms)/admin.
  // Collection Users vẫn dùng để đăng nhập (REST /api/users/login|logout).
  admin: {
    user: Users.slug,
    importMap: { baseDir: path.resolve(dirname) },
  },
  // Chỉ dùng tiếng Việt cho mọi người dùng (không phụ thuộc ngôn ngữ trình duyệt)
  i18n: { supportedLanguages: { vi }, fallbackLanguage: 'vi' },
  // Website + CMS chỉ dùng Local API và REST → tắt GraphQL để giảm bề mặt tấn công
  graphQL: { disable: true },
  collections: [
    QuoteRequests,
    Applications,
    Jobs,
    CvFiles,
    Services,
    Industries,
    Projects,
    Posts,
    Categories,
    Testimonials,
    Clients,
    Media,
    Users,
  ],
  globals: [SiteSettings],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  db: postgresAdapter({
    pool: { connectionString: process.env.DATABASE_URL || '' },
    // Toàn bộ bảng nằm trong schema riêng để không đụng dữ liệu dự án khác trên cùng Supabase
    schemaName: process.env.DATABASE_SCHEMA || 'baovethanglong',
    // Không dùng "push" (drizzle sẽ so sánh với các schema khác trong DB dùng chung) – chỉ dùng migration
    push: false,
    migrationDir: path.resolve(dirname, 'migrations'),
    prodMigrations: migrations,
  }),
  email: smtpConfigured
    ? nodemailerAdapter({
        defaultFromAddress: process.env.SMTP_FROM_EMAIL || process.env.SMTP_USER || '',
        defaultFromName: process.env.SMTP_FROM_NAME || 'Bảo Vệ Thăng Long',
        transportOptions: {
          host: process.env.SMTP_HOST,
          port: Number(process.env.SMTP_PORT || 587),
          secure: Number(process.env.SMTP_PORT) === 465,
          auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
        },
      })
    : undefined,
  sharp,
  upload: { limits: { fileSize: 10_000_000 } },
  plugins: [
    seoPlugin({
      collections: ['services', 'industries', 'projects', 'posts', 'jobs'],
      uploadsCollection: 'media',
      tabbedUI: true,
      generateTitle: ({ doc }) => `${(doc as { title?: string })?.title ?? ''} | Bảo Vệ Thăng Long`,
      generateDescription: ({ doc }) => {
        const d = doc as { shortDescription?: string; excerpt?: string; summary?: string }
        return d?.shortDescription || d?.excerpt || d?.summary || ''
      },
    }),
  ],
})
