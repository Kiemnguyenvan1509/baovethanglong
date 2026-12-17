/**
 * Gửi tin nhắn văn bản từ Zalo Official Account tới nhân viên (đã "Quan tâm" OA).
 * API: https://developers.zalo.me/docs/official-account/tin-nhan/tin-tu-van/gui-tin-tu-van-dang-van-ban
 *
 * Lưu ý: tin tư vấn chỉ gửi được cho người đã tương tác với OA trong vòng 7 ngày (chính sách Zalo).
 * Access token hết hạn sau ~25 giờ, cần làm mới bằng refresh token (xem README).
 */
export async function sendZaloText(text: string): Promise<void> {
  const token = process.env.ZALO_OA_ACCESS_TOKEN
  const ids = (process.env.ZALO_OA_RECIPIENT_IDS || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
  if (!token || ids.length === 0) return

  await Promise.allSettled(
    ids.map(async (user_id) => {
      const res = await fetch('https://openapi.zalo.me/v3.0/oa/message/cs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', access_token: token },
        body: JSON.stringify({ recipient: { user_id }, message: { text: text.slice(0, 2000) } }),
      })
      const json = (await res.json().catch(() => ({}))) as { error?: number; message?: string }
      if (!res.ok || (json.error && json.error !== 0)) {
        console.error('[zalo] gửi thất bại', user_id, json)
      }
    }),
  )
}
