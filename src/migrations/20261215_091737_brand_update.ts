import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "baovethanglong"."site_settings" ALTER COLUMN "legal_name" SET DEFAULT 'Công ty Cổ phần Dịch vụ Bảo vệ Thăng Long';
  ALTER TABLE "baovethanglong"."site_settings" ALTER COLUMN "tagline" SET DEFAULT 'An toàn của bạn – Danh dự của chúng tôi';
  ALTER TABLE "baovethanglong"."site_settings" ALTER COLUMN "facebook_url" SET DEFAULT 'https://www.facebook.com/profile.php?id=61577628980749';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "baovethanglong"."site_settings" ALTER COLUMN "legal_name" SET DEFAULT 'Công ty CP Dịch vụ Bảo vệ Thăng Long';
  ALTER TABLE "baovethanglong"."site_settings" ALTER COLUMN "tagline" SET DEFAULT 'Đạo đức – Sức khỏe – Chuyên nghiệp';
  ALTER TABLE "baovethanglong"."site_settings" ALTER COLUMN "facebook_url" SET DEFAULT 'https://www.facebook.com/baovethanglongTPHCM';`)
}
