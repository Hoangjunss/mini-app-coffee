import { produce } from 'immer'
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { storage } from '@/utils/storage'
import { Product, Topping } from '../products/use-menu'
import type { SugarLevel, IceLevel, CoffeeSize } from '@/constants/coffee'

export type CartItem = {
  id: string              // key: "productId:sizeLabel:toppingIds:sugarLevel:iceLevel"
  product: Product
  toppings?: Topping[]
  note?: string
  quantity: number
  price: number           // Giá một đơn vị (đã tính size + toppings)
  total: number           // price * quantity

  // === THÊM CHO CAFE ===
  size?: CoffeeSize | null
  sizeModifier?: number
  sugarLevel?: SugarLevel | null
  iceLevel?: IceLevel | null

  createdAt: number
}

type AddToCartPayload = {
  product: Product
  toppings?: Topping[]
  size?: CoffeeSize | null
  sizeModifier?: number
  sugarLevel?: SugarLevel | null
  iceLevel?: IceLevel | null
}

type Cart = {
  items: Record<string, CartItem>
  total: number
  createdAt?: number
  actions: {
    add: (payload: AddToCartPayload) => void
    remove: (id: CartItem['id']) => void
    increase: (id: CartItem['id']) => void
    decrease: (id: CartItem['id']) => void
    updateNote: (id: CartItem['id'], note: string) => void
    clear: () => void
    productsUpdated: (products: Product[]) => void
  }
}

/** Tạo key duy nhất cho mỗi combination sản phẩm + options */
function buildCartItemId(
  product: Product,
  toppings: Topping[] = [],
  size?: CoffeeSize | null,
  sugarLevel?: SugarLevel | null,
  iceLevel?: IceLevel | null,
) {
  const toppingIds = toppings.map((t) => t.id).sort().join(',')
  return `${product.id}:${size || 'nosize'}:${toppingIds}:${sugarLevel || 'nosugar'}:${iceLevel || 'noice'}`
}

function calcTotal(items: CartItem[]) {
  return items.reduce((acc, item) => acc + item.total, 0)
}

export const useCart = create(
  persist<Cart>(
    (set) => ({
      items: {},
      total: 0,
      actions: {
        add: ({ product, toppings, size, sizeModifier = 0, sugarLevel, iceLevel }) =>
          set(
            produce<Cart>((state) => {
              const id = buildCartItemId(product, toppings, size, sugarLevel, iceLevel)
              const item = state.items[id]
              const quantity = (item?.quantity || 0) + 1
              // Tính giá: basePrice + chênh lệch size + tổng toppings
              const toppingsTotal = toppings?.reduce((acc, t) => acc + t.price, 0) || 0
              const price = product.price + sizeModifier + toppingsTotal
              state.items[id] = {
                id,
                product,
                toppings,
                size,
                sizeModifier,
                sugarLevel,
                iceLevel,
                quantity,
                price,
                total: price * quantity,
                note: item?.note || '',
                createdAt: item?.createdAt || Date.now(),
              }
              state.total = calcTotal(Object.values(state.items))
            }),
          ),

        // Giữ nguyên remove, increase, decrease, updateNote, clear từ source gốc
        remove: (id) =>
          set(produce<Cart>((state) => {
            if (!state.items[id]) return
            delete state.items[id]
            state.total = calcTotal(Object.values(state.items))
          })),

        increase: (id) =>
          set(produce<Cart>((state) => {
            if (!state.items[id]) return
            state.items[id].quantity += 1
            state.items[id].total = state.items[id].price * state.items[id].quantity
            state.total = calcTotal(Object.values(state.items))
          })),

        decrease: (id) =>
          set(produce<Cart>((state) => {
            if (!state.items[id]) return
            if (state.items[id].quantity === 1) {
              delete state.items[id]
              state.total = calcTotal(Object.values(state.items))
              return
            }
            state.items[id].quantity -= 1
            state.items[id].total = state.items[id].price * state.items[id].quantity
            state.total = calcTotal(Object.values(state.items))
          })),

        updateNote: (id, note) =>
          set(produce<Cart>((state) => {
            if (!state.items[id]) return
            state.items[id].note = note
          })),

        clear: () => set({ items: {}, total: 0 }),

        productsUpdated: (products) =>
          set(produce<Cart>((state) => {
            const productsMap = products.reduce((acc, p) => ({ ...acc, [p.id]: p }), {} as Record<number, Product>)
            const newItems: Record<string, CartItem> = {}
            Object.values(state.items).forEach((item) => {
              const product = productsMap[item.product.id]
              if (!product) return
              const toppingsTotal = item.toppings?.reduce((acc, t) => acc + t.price, 0) || 0
              const price = product.price + (item.sizeModifier || 0) + toppingsTotal
              newItems[item.id] = { ...item, product, price, total: price * item.quantity }
            })
            state.items = newItems
            state.total = calcTotal(Object.values(state.items))
          })),
      },
    }),
    {
      name: 'coffee-cart',
      storage: storage,
      partialize: (state) => {
        const now = Date.now()
        const createdAt = new Date(state.createdAt || now)
        // Tự động reset cart sau 12h
        if (now - createdAt.getTime() > 12 * 60 * 60 * 1000) {
          return { items: {}, total: 0, createdAt: now } as Cart
        }
        return { items: state.items, total: state.total, createdAt: createdAt.getTime() } as Cart
      },
    },
  ),
)

export const useTotalCartItems = () =>
  useCart((state) => Object.values(state.items).reduce((acc, item) => acc + item.quantity, 0))