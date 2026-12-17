/**
 * Tạo schema riêng cho website trong database (Supabase/PostgreSQL).
 * Chạy: npm run db:schema
 */
import 'dotenv/config'
import pg from 'pg'

const schema = process.env.DATABASE_SCHEMA || 'baovethanglong'
const url = process.env.DATABASE_URL

if (!url || url.includes('YOUR_PASSWORD')) {
  console.error('❌ Chưa cấu hình DATABASE_URL trong file .env')
  process.exit(1)
}
if (!/^[a-z_][a-z0-9_]*$/.test(schema)) {
  console.error(`❌ Tên schema không hợp lệ: ${schema}`)
  process.exit(1)
}

const client = new pg.Client({ connectionString: url })
await client.connect()
try {
  await client.query(`CREATE SCHEMA IF NOT EXISTS "${schema}"`)
  const { rows } = await client.query(
    `SELECT count(*)::int AS tables FROM information_schema.tables WHERE table_schema = $1`,
    [schema],
  )
  console.log(`✅ Schema "${schema}" đã sẵn sàng (hiện có ${rows[0].tables} bảng).`)
} finally {
  await client.end()
}
