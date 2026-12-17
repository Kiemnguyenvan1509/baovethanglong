import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "baovethanglong"."site_settings" ALTER COLUMN "legal_name" SET DEFAULT 'Công ty Cổ phần Giải pháp Công nghệ Bảo vệ Thăng Long';
  ALTER TABLE "baovethanglong"."site_settings" ALTER COLUMN "license_number" SET DEFAULT '109/GCN-C01';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "baovethanglong"."site_settings" ALTER COLUMN "legal_name" SET DEFAULT 'Công ty Cổ phần Dịch vụ Bảo vệ Thăng Long';
  ALTER TABLE "baovethanglong"."site_settings" ALTER COLUMN "license_number" SET DEFAULT '85/GXN';`)
}
