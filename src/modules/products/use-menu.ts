import { useQuery } from '@tanstack/react-query'
import { request } from '@/utils/request'
import { useCart } from '../orders/use-cart'

/** Topping (giữ nguyên interface gốc) */
export type Topping = {
  id: number
  name: string
  price: number
  status: 'ACTIVE' | 'INACTIVE'
}

/** Size option */
export type SizeOption = {
  label: string            // "S", "M", "L"
  priceModifier: number    // Chênh lệch giá
}

/** Sản phẩm cafe — mở rộng từ Product gốc */
export type Product = {
  id: number
  name: string
  description: string
  imageUrl: string
  price: number            // = basePrice (giá size M)
  sku: string | null
  status: 'ACTIVE' | 'SOLD_OUT' | 'INACTIVE'
  category: { id: number; name: string } | null

  // === THÊM CHO CAFE ===
  sizes: SizeOption[]                // [] = không có chọn size
  toppings: Topping[]
  sugarOptions: string[]             // [] = không hỏi đường
  iceOptions: string[]               // [] = không hỏi đá
  defaultSugar?: string
  defaultIce?: string
}

export type MenuItem = {
  category: {
    id: number
    name: string
    description: string | null
    merchantId: number
    status: 'ACTIVE' | 'INACTIVE'
  }
  products: Product[]
}

export function useMenu() {
  const productsUpdated = useCart((state) => state.actions.productsUpdated)

  return useQuery({
    queryKey: ['menu'],
    queryFn: async () => {
      const res = await request<MenuItem[]>('/menu-items')
      // Cập nhật lại giá trong giỏ hàng khi menu thay đổi
      const allProducts = res.flatMap((item) => item.products)
      productsUpdated(allProducts)
      return res
    },
  })
}