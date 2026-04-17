// Định nghĩa các hằng số đặc thù cho quán cafe

/** Các lựa chọn Size */
export const COFFEE_SIZES = [
  { label: 'S', description: 'Nhỏ', priceModifier: -5000 },
  { label: 'M', description: 'Vừa', priceModifier: 0 },
  { label: 'L', description: 'Lớn', priceModifier: 10000 },
] as const

export type CoffeeSize = (typeof COFFEE_SIZES)[number]['label']

/** Các lựa chọn lượng đường */
export const SUGAR_OPTIONS = ['0%', '30%', '50%', '70%', '100%'] as const
export type SugarLevel = (typeof SUGAR_OPTIONS)[number]
export const DEFAULT_SUGAR: SugarLevel = '70%'

/** Các lựa chọn lượng đá */
export const ICE_OPTIONS = ['Không đá', 'Ít đá', 'Bình thường', 'Nhiều đá'] as const
export type IceLevel = (typeof ICE_OPTIONS)[number]
export const DEFAULT_ICE: IceLevel = 'Bình thường'

/** Nhãn hiển thị trạng thái đơn hàng */
export const ORDER_STATUS_LABELS: Record<string, string> = {
  PENDING:   '⏳ Chờ xác nhận',
  CONFIRMED: '✅ Đã xác nhận',
  BREWING:   '☕ Đang pha chế',
  READY:     '🛎️ Sẵn sàng',
  COMPLETED: '✔️ Hoàn thành',
  CANCELLED: '❌ Đã hủy',
}

/** Nhãn phương thức thanh toán */
export const PAYMENT_METHOD_LABELS: Record<string, string> = {
  CASH:     '💵 Tiền mặt',
  ZALOPAY:  '💳 ZaloPay',
  TRANSFER: '🏦 Chuyển khoản',
}