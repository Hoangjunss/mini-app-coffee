import React, { useState } from 'react'
import { Button, Checkbox, Text } from 'zmp-ui'
import { formatMoney } from '@/utils/format'
import { Product, Topping } from '../use-menu'
import { COFFEE_SIZES, SUGAR_OPTIONS, ICE_OPTIONS, DEFAULT_SUGAR, DEFAULT_ICE } from '@/constants/coffee'
import type { CoffeeSize, SugarLevel, IceLevel } from '@/constants/coffee'
import { clsx } from '@/utils/clsx'

type Props = {
  item: Product
  onClose: () => void
  onAdd: (options: {
    toppings: Topping[]
    size?: CoffeeSize | null
    sizeModifier?: number
    sugarLevel?: SugarLevel | null
    iceLevel?: IceLevel | null
  }) => void
}

export function ProductOptionsSheet({ item, onClose, onAdd }: Props) {
  const [selectedSize, setSelectedSize] = useState<CoffeeSize | null>(
    item.sizes.length > 0 ? 'M' : null
  )
  const [selectedToppings, setSelectedToppings] = useState<Topping[]>([])
  const [sugarLevel, setSugarLevel] = useState<SugarLevel | null>(
    item.sugarOptions.length > 0 ? (item.defaultSugar as SugarLevel || DEFAULT_SUGAR) : null
  )
  const [iceLevel, setIceLevel] = useState<IceLevel | null>(
    item.iceOptions.length > 0 ? (item.defaultIce as IceLevel || DEFAULT_ICE) : null
  )

  const sizeModifier = item.sizes.find(s => s.label === selectedSize)?.priceModifier || 0
  const toppingsTotal = selectedToppings.reduce((sum, t) => sum + t.price, 0)
  const previewPrice = item.price + sizeModifier + toppingsTotal

  function toggleTopping(topping: Topping) {
    setSelectedToppings(prev =>
      prev.some(t => t.id === topping.id)
        ? prev.filter(t => t.id !== topping.id)
        : [...prev, topping]
    )
  }

  return (
    <div className="max-h-[75vh] overflow-auto pb-safe">
      {/* Size selector */}
      {item.sizes.length > 0 && (
        <div className="px-5 py-4">
          <Text className="text-base font-semibold text-text mb-3">Chon Size</Text>
          <div className="grid grid-cols-3 gap-3">
            {item.sizes.map(size => (
              <button
                key={size.label}
                onClick={() => setSelectedSize(size.label as CoffeeSize)}
                className={clsx(
                  'relative py-4 rounded-2xl border-2 transition-all duration-200',
                  selectedSize === size.label
                    ? 'border-primary bg-primary/5 shadow-soft'
                    : 'border-border bg-surface hover:border-primary/30'
                )}
              >
                {/* Size Label */}
                <div className={clsx(
                  'text-2xl font-bold mb-1',
                  selectedSize === size.label ? 'text-primary' : 'text-text'
                )}>
                  {size.label}
                </div>
                {/* Price */}
                <div className={clsx(
                  'text-xs font-medium',
                  selectedSize === size.label ? 'text-primary' : 'text-text-secondary'
                )}>
                  {size.priceModifier === 0
                    ? formatMoney(item.price)
                    : size.priceModifier > 0
                    ? `+${formatMoney(size.priceModifier)}`
                    : formatMoney(size.priceModifier)}
                </div>
                {/* Selected Indicator */}
                {selectedSize === size.label && (
                  <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                      <path d="M5 13L9 17L19 7" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Toppings */}
      {item.toppings.filter(t => t.status === 'ACTIVE').length > 0 && (
        <div className="px-5 py-4 border-t border-divider">
          <Text className="text-base font-semibold text-text mb-3">Them Topping</Text>
          <div className="space-y-2">
            {item.toppings
              .filter(t => t.status === 'ACTIVE')
              .map(topping => {
                const isSelected = selectedToppings.some(t => t.id === topping.id)
                return (
                  <button
                    key={topping.id}
                    onClick={() => toggleTopping(topping)}
                    className={clsx(
                      'w-full flex items-center justify-between p-4 rounded-xl border-2 transition-all',
                      isSelected
                        ? 'border-primary bg-primary/5'
                        : 'border-border bg-surface'
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <div className={clsx(
                        'w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all',
                        isSelected
                          ? 'bg-primary border-primary'
                          : 'border-text-subtle'
                      )}>
                        {isSelected && (
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                            <path d="M5 13L9 17L19 7" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        )}
                      </div>
                      <span className={clsx(
                        'font-medium',
                        isSelected ? 'text-primary' : 'text-text'
                      )}>
                        {topping.name}
                      </span>
                    </div>
                    <span className={clsx(
                      'text-sm font-medium',
                      topping.price > 0 ? 'text-primary' : 'text-text-subtle'
                    )}>
                      {topping.price === 0 ? 'Mien phi' : `+${formatMoney(topping.price)}`}
                    </span>
                  </button>
                )
              })}
          </div>
        </div>
      )}

      {/* Sugar level */}
      {item.sugarOptions.length > 0 && (
        <div className="px-5 py-4 border-t border-divider">
          <Text className="text-base font-semibold text-text mb-3">Luong duong</Text>
          <div className="flex flex-wrap gap-2">
            {item.sugarOptions.map(opt => (
              <button
                key={opt}
                onClick={() => setSugarLevel(opt as SugarLevel)}
                className={clsx(
                  'px-4 py-2.5 rounded-full border-2 text-sm font-medium transition-all',
                  sugarLevel === opt
                    ? 'border-primary bg-primary text-white'
                    : 'border-border text-text-secondary hover:border-primary/30'
                )}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Ice level */}
      {item.iceOptions.length > 0 && (
        <div className="px-5 py-4 border-t border-divider">
          <Text className="text-base font-semibold text-text mb-3">Luong da</Text>
          <div className="flex flex-wrap gap-2">
            {item.iceOptions.map(opt => (
              <button
                key={opt}
                onClick={() => setIceLevel(opt as IceLevel)}
                className={clsx(
                  'px-4 py-2.5 rounded-full border-2 text-sm font-medium transition-all',
                  iceLevel === opt
                    ? 'border-primary bg-primary text-white'
                    : 'border-border text-text-secondary hover:border-primary/30'
                )}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Add to cart button - Fixed at bottom */}
      <div className="sticky bottom-0 p-5 bg-background border-t border-divider">
        <Button 
          fullWidth 
          variant="primary" 
          size="large"
          className="h-14 text-base font-semibold rounded-2xl"
          onClick={() => onAdd({ 
            toppings: selectedToppings, 
            size: selectedSize, 
            sizeModifier, 
            sugarLevel, 
            iceLevel 
          })}
        >
          Them vao gio - {formatMoney(previewPrice)}
        </Button>
      </div>
    </div>
  )
}
