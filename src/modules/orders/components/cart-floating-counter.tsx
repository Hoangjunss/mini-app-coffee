import React from 'react'
import { useDebounceValue } from 'usehooks-ts'
import { Text, useNavigate } from 'zmp-ui'

import { IconShoppingCart } from '@/components/icons'
import { Routes } from '@/constants/routes'
import { useAnimate } from '@/hooks/use-animate'
import { clsx } from '@/utils/clsx'
import { formatMoney } from '@/utils/format'

import { useCart, useTotalCartItems } from '../use-cart'

export function CartFloatingCounter() {
  const { total } = useCart()
  const totalItems = useTotalCartItems()

  const navigate = useNavigate()

  const [totalDebounced] = useDebounceValue(total, 350)
  const [totalItemsDebounced] = useDebounceValue(totalItems, 350)

  const [animate] = useAnimate(totalDebounced)

  return (
    <div
      className={clsx(
        'fixed left-0 right-0 z-10 with-bottom-nav bottom-4 px-4 transition-all duration-300 ease-out',
        totalItems > 0 ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0',
      )}
    >
      <div
        className={clsx(
          'fab-cart relative overflow-hidden',
          animate && 'animate-bounce-add',
        )}
        onClick={() => {
          navigate(Routes.merchant.cart(), { animate: false, replace: true })
        }}
      >
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -top-4 -right-4 w-24 h-24 rounded-full bg-white/20" />
          <div className="absolute -bottom-6 -left-6 w-32 h-32 rounded-full bg-white/10" />
        </div>
        
        {/* Content */}
        <div className="relative flex items-center w-full">
          {/* Cart Icon with Badge */}
          <div className="relative">
            <div className="w-11 h-11 rounded-full bg-white/20 flex items-center justify-center">
              <IconShoppingCart className="w-6 h-6" />
            </div>
            {/* Item Count Badge */}
            <div className="absolute -top-1 -right-1 min-w-5 h-5 rounded-full bg-white text-primary text-xs font-bold flex items-center justify-center px-1.5">
              {totalItemsDebounced}
            </div>
          </div>
          
          {/* Text */}
          <div className="ml-3 flex-1">
            <Text className="text-white/80 text-xs">Gio hang cua ban</Text>
            <Text className="text-white font-semibold">Xem gio hang</Text>
          </div>
          
          {/* Price */}
          <div className="text-right">
            <Text className="text-white font-bold text-lg">
              {formatMoney(totalDebounced)}
            </Text>
          </div>
          
          {/* Arrow */}
          <div className="ml-3 w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M9 18L15 12L9 6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>
      </div>
    </div>
  )
}