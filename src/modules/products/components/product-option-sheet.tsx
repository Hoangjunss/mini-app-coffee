import React, { useState } from 'react'
import { Button, Checkbox, List, Text } from 'zmp-ui'
import { formatMoney } from '@/utils/format'
import { Product, Topping } from '../use-menu'
import { COFFEE_SIZES, SUGAR_OPTIONS, ICE_OPTIONS, DEFAULT_SUGAR, DEFAULT_ICE } from '@/constants/coffee'
import type { CoffeeSize, SugarLevel, IceLevel } from '@/constants/coffee'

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
    <div className="max-h-[80vh] overflow-auto">
      {/* Size selector */}
      {item.sizes.length > 0 && (
        <div className="px-4 py-3">
          <Text size="large" className="font-medium mb-2">Chọn Size</Text>
          <div className="flex gap-2">
            {item.sizes.map(size => (
              <button
                key={size.label}
                onClick={() => setSelectedSize(size.label as CoffeeSize)}
                className={`flex-1 py-2 rounded-lg border-2 transition-all ${
                  selectedSize === size.label
                    ? 'border-primary bg-primary/10 text-primary font-bold'
                    : 'border-border text-text-secondary'
                }`}
              >
                <div className="text-center">
                  <div className="font-bold">{size.label}</div>
                  <div className="text-xs">
                    {size.priceModifier === 0
                      ? formatMoney(item.price)
                      : size.priceModifier > 0
                      ? `+${formatMoney(size.priceModifier)}`
                      : formatMoney(size.priceModifier)}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Toppings */}
      {item.toppings.filter(t => t.status === 'ACTIVE').length > 0 && (
        <div className="px-4 py-3 border-t border-divider">
          <Text size="large" className="font-medium mb-2">Thêm Topping</Text>
          <List>
            {item.toppings
              .filter(t => t.status === 'ACTIVE')
              .map(topping => (
                <List.Item
                  key={topping.id}
                  title={topping.name}
                  suffix={
                    <Checkbox
                      value={topping.id.toString()}
                      checked={selectedToppings.some(t => t.id === topping.id)}
                      onChange={() => toggleTopping(topping)}
                    />
                  }
                  onClick={() => toggleTopping(topping)}
                >
                  <div className="flex justify-between w-full">
                    <span>{topping.name}</span>
                    <span className={topping.price > 0 ? 'text-primary' : 'text-text-subtle'}>
                      {topping.price === 0 ? 'Miễn phí' : `+${formatMoney(topping.price)}`}
                    </span>
                  </div>
                </List.Item>
              ))}
          </List>
        </div>
      )}

      {/* Sugar level */}
      {item.sugarOptions.length > 0 && (
        <div className="px-4 py-3 border-t border-divider">
          <Text size="large" className="font-medium mb-2">Lượng đường</Text>
          <div className="flex gap-2 flex-wrap">
            {item.sugarOptions.map(opt => (
              <button
                key={opt}
                onClick={() => setSugarLevel(opt as SugarLevel)}
                className={`px-3 py-1.5 rounded-full border transition-all text-sm ${
                  sugarLevel === opt
                    ? 'border-primary bg-primary/10 text-primary font-medium'
                    : 'border-border text-text-secondary'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Ice level */}
      {item.iceOptions.length > 0 && (
        <div className="px-4 py-3 border-t border-divider">
          <Text size="large" className="font-medium mb-2">Lượng đá</Text>
          <div className="flex gap-2 flex-wrap">
            {item.iceOptions.map(opt => (
              <button
                key={opt}
                onClick={() => setIceLevel(opt as IceLevel)}
                className={`px-3 py-1.5 rounded-full border transition-all text-sm ${
                  iceLevel === opt
                    ? 'border-primary bg-primary/10 text-primary font-medium'
                    : 'border-border text-text-secondary'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Add to cart button */}
      <div className="p-4 border-t border-divider">
        <Button fullWidth variant="primary" onClick={() => onAdd({ toppings: selectedToppings, size: selectedSize, sizeModifier, sugarLevel, iceLevel })}>
          Thêm vào giỏ — {formatMoney(previewPrice)}
        </Button>
      </div>
    </div>
  )
}