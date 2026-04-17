import React from 'react'
import { Text } from 'zmp-ui'

import { formatMoney } from '@/utils/format'

import { useOrders } from '../use-orders'

export function OrdersTotal() {
  const { data } = useOrders()
  if (!data?.orders) return null

  const total = data.orders.reduce((acc, order) => acc + order.total, 0)
  const totalItems = data.orders.reduce(
    (acc, order) => acc + order.items.reduce((accItem, item) => accItem + item.quantity, 0),
    0,
  )

  return (
    <div className="mx-4 mb-4">
      <div className="card-modern p-5">
        {/* Summary Header */}
        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-primary">
              <path d="M9 5H7C5.89543 5 5 5.89543 5 7V19C5 20.1046 5.89543 21 7 21H17C18.1046 21 19 20.1046 19 19V7C19 5.89543 18.1046 5 17 5H15M9 5C9 6.10457 9.89543 7 11 7H13C14.1046 7 15 6.10457 15 5M9 5C9 3.89543 9.89543 3 11 3H13C14.1046 3 15 3.89543 15 5M12 12H15M12 16H15M9 12H9.01M9 16H9.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </div>
          <Text className="font-semibold text-text">Tong ket don hang</Text>
        </div>
        
        {/* Details */}
        <div className="space-y-3 mb-4">
          <div className="flex justify-between items-center">
            <Text className="text-text-secondary">So mon da goi</Text>
            <Text className="font-medium text-text">{totalItems} mon</Text>
          </div>
          <div className="flex justify-between items-center">
            <Text className="text-text-secondary">So lan order</Text>
            <Text className="font-medium text-text">{data.orders.length} lan</Text>
          </div>
        </div>
        
        {/* Divider */}
        <div className="h-px bg-divider my-4" />
        
        {/* Total */}
        <div className="flex justify-between items-center">
          <Text className="text-lg font-semibold text-text">Tong cong</Text>
          <Text className="text-2xl font-bold text-primary">
            {formatMoney(total)}
          </Text>
        </div>
        
        {/* Note */}
        <Text size="xSmall" className="text-text-subtle mt-3 text-center">
          (*) Gia chua bao gom thue VAT va phi phuc vu
        </Text>
      </div>
    </div>
  )
}