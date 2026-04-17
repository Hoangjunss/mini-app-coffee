import React from 'react'
import { Text } from 'zmp-ui'

import { IconPostNotif } from '@/components/icons'
import { clsx } from '@/utils/clsx'
import { formatMoney, formatTime } from '@/utils/format'

import { Order } from '../use-orders'

export function OrdersItem({ num, order, mutedPrice }: { num: number; order: Order; mutedPrice?: boolean }) {
  return (
    <div className="card-modern overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary/5 to-secondary/5 px-4 py-3 border-b border-divider">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
              <span className="text-sm font-bold text-primary">#{num}</span>
            </div>
            <div>
              <Text className="font-semibold text-text">Order lan {num}</Text>
              <Text size="xSmall" className="text-text-secondary">
                {formatTime(order.createdAt, 'HH:mm')}
              </Text>
            </div>
          </div>
          <div className="px-3 py-1 rounded-full bg-green-50 text-green-600 text-xs font-medium">
            Da xac nhan
          </div>
        </div>
      </div>
      
      {/* Items */}
      <div className="p-4">
        {order.items.map((item, index) => (
          <div key={item.id}>
            {index !== 0 && <div className="h-px bg-divider my-3" />}
            <div className="flex gap-3">
              {/* Image & Quantity */}
              <div className="relative shrink-0">
                <img 
                  src={item.product.imageUrl} 
                  alt={item.product.name} 
                  className="w-14 h-14 object-cover rounded-xl" 
                />
                <div className="absolute -bottom-1 -right-1 min-w-5 h-5 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center px-1">
                  x{item.quantity}
                </div>
              </div>
              
              {/* Details */}
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start gap-2">
                  <Text className="font-medium text-text line-clamp-1">
                    {item.product.name}
                  </Text>
                  <Text 
                    size="small" 
                    className={clsx(
                      'shrink-0 font-semibold',
                      mutedPrice ? 'text-text-secondary' : 'text-primary'
                    )}
                  >
                    {formatMoney(item.itemPrice)}
                  </Text>
                </div>
                
                {/* Toppings */}
                {item.toppings && item.toppings.length > 0 && (
                  <Text size="small" className="text-text-secondary mt-1">
                    + {item.toppings.map((_) => _.name).join(', ')}
                  </Text>
                )}
                
                {/* Note */}
                {item.note && (
                  <div className="flex items-center gap-1 mt-1.5 text-primary">
                    <IconPostNotif size={14} />
                    <Text size="xSmall" className="text-primary">{item.note}</Text>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}