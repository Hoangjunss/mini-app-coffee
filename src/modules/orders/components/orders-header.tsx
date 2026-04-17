import React from 'react'
import { Text } from 'zmp-ui'

import { useOrderSessionOwner } from '@/modules/orders/use-order-session'
import { clsx } from '@/utils/clsx'

type Props = {
  highlightOwner?: boolean
}

export function OrdersHeader({ highlightOwner }: Props) {
  const owner = useOrderSessionOwner()
  return (
    <div className="inset-top bg-surface">
      <div className="p-5">
        <div className="flex items-center justify-between">
          <div>
            <Text className="text-xl font-bold text-text">
              Thong tin goi mon
            </Text>
            {owner && (
              <Text size="small" className="text-text-secondary mt-1">
                <span>Nguoi tao: </span>
                <span className={clsx(
                  highlightOwner 
                    ? 'text-primary font-semibold' 
                    : 'text-text-secondary'
                )}>
                  {owner.name}
                </span>
              </Text>
            )}
          </div>
          
          {/* Status Badge */}
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-green-50 text-green-600">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-xs font-medium">Dang hoat dong</span>
          </div>
        </div>
      </div>
    </div>
  )
}