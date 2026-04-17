import React, { useState } from 'react'
import { Button, Icon, Sheet, Text } from 'zmp-ui'

import { Portal } from '@/components'
import { useMerchantEnableOrder } from '@/modules/merchants/use-merchant'
import { useCart } from '@/modules/orders/use-cart'
import { clsx } from '@/utils/clsx'
import { formatMoney } from '@/utils/format'

import { Product, Topping } from '../use-menu'
import { ProductOptionsSheet } from './product-option-sheet'
import type { CoffeeSize, SugarLevel, IceLevel } from '@/constants/coffee'

type Props = {
  item: Product
}

export function ProductItem({ item }: Props) {
  const [showSheet, setShowSheet] = useState(false)
  const { actions } = useCart()
  const enableOrder = useMerchantEnableOrder()

  const isSoldOut = item.status === 'SOLD_OUT'
  const hasOptions = item.sizes.length > 0 || item.toppings.filter(t => t.status === 'ACTIVE').length > 0 || item.sugarOptions.length > 0 || item.iceOptions.length > 0

  function handleClickAddToCart() {
    if (isSoldOut) return
    if (hasOptions) {
      setShowSheet(true)
    } else {
      actions.add({ product: item })
    }
  }

  function handleAddWithOptions(opts: {
    toppings: Topping[]
    size?: CoffeeSize | null
    sizeModifier?: number
    sugarLevel?: SugarLevel | null
    iceLevel?: IceLevel | null
  }) {
    actions.add({
      product: item,
      toppings: opts.toppings,
      size: opts.size,
      sizeModifier: opts.sizeModifier,
      sugarLevel: opts.sugarLevel,
      iceLevel: opts.iceLevel,
    })
    setShowSheet(false)
  }

  return (
    <>
      <div 
        className={clsx(
          'card-modern group cursor-pointer',
          isSoldOut && 'opacity-60'
        )}
        onClick={handleClickAddToCart}
      >
        {/* Image Container */}
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={item.imageUrl}
            alt={item.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-active:opacity-100 transition-opacity" />
          
          {/* Sold Out Badge */}
          {isSoldOut && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/40">
              <span className="bg-white/90 text-text px-4 py-2 rounded-full text-sm font-semibold">
                Het hang
              </span>
            </div>
          )}
          
          {/* Quick Add Button */}
          {enableOrder && !isSoldOut && (
            <div className="absolute bottom-3 right-3">
              <button 
                className="w-10 h-10 rounded-full bg-white shadow-medium flex items-center justify-center text-primary transition-transform active:scale-90"
                onClick={(e) => {
                  e.stopPropagation()
                  handleClickAddToCart()
                }}
              >
                <Icon icon="zi-plus" size={20} />
              </button>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4">
          {/* Product Name */}
          <Text 
            size="large" 
            className="font-semibold text-text line-clamp-1 mb-1"
          >
            {item.name}
          </Text>
          
          {/* Description */}
          {item.description && (
            <Text 
              size="small" 
              className="text-text-secondary line-clamp-2 mb-3 leading-relaxed"
            >
              {item.description}
            </Text>
          )}
          
          {/* Price & Options Row */}
          <div className="flex items-center justify-between">
            <div className="flex flex-col">
              <span className="text-lg font-bold text-primary">
                {formatMoney(item.price)}
              </span>
              {item.sizes.length > 0 && (
                <span className="text-xs text-text-subtle">
                  Size M
                </span>
              )}
            </div>
            
            {/* Size Indicators */}
            {item.sizes.length > 0 && (
              <div className="flex gap-1">
                {item.sizes.map(size => (
                  <span 
                    key={size.label}
                    className="w-6 h-6 rounded-full bg-surface-elevated text-xs font-medium flex items-center justify-center text-text-secondary"
                  >
                    {size.label}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Options Sheet */}
      <Portal>
        <Sheet
          visible={showSheet}
          onClose={() => setShowSheet(false)}
          height="auto"
        >
          {/* Custom header inside Sheet */}
          <div className="p-4 border-b border-divider flex items-center gap-3 bg-white sticky top-0 z-10">
            <img 
              src={item.imageUrl} 
              alt={item.name}
              className="w-12 h-12 rounded-xl object-cover"
            />
            <div>
              <Text size="large" className="font-semibold">{item.name}</Text>
              <Text size="small" className="text-primary font-medium">{formatMoney(item.price)}</Text>
            </div>
          </div>
          <ProductOptionsSheet 
            item={item} 
            onClose={() => setShowSheet(false)} 
            onAdd={handleAddWithOptions}
          />
        </Sheet>
      </Portal>
    </>
  )
}