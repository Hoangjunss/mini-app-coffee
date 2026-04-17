import { animated, useSpring } from '@react-spring/web'
import { useDrag } from '@use-gesture/react'
import React, { useRef, useState } from 'react'
import { useResizeObserver } from 'usehooks-ts'
import { Button, Icon, Modal, Text } from 'zmp-ui'

import { Portal } from '@/components'
import { IconMinus, IconPostNotif } from '@/components/icons'
import plateImage from '@/static/images/plate.svg'
import { clsx } from '@/utils/clsx'
import { formatMoney } from '@/utils/format'

import { CartItem, useCart } from '../use-cart'
import { useOrdersTab } from '../use-orders-tab'
import { EditNoteSheet } from './edit-note-sheet'

export function CartList() {
  const { items, actions } = useCart()

  const [editNoteId, setEditNoteId] = useState('')
  const [openEdit, setOpenEdit] = useState(false)
  const [deleteId, setDeleteId] = useState('')

  const itemsCount = Object.keys(items).length

  return (
    <>
      {itemsCount === 0 && <Empty />}
      {itemsCount > 0 && (
        <div className="px-4 py-5">
          {/* Tip Banner */}
          <div className="flex items-center gap-2 px-4 py-3 rounded-2xl bg-primary/5 border border-primary/10 mb-5">
            <IconPostNotif size={20} className="text-primary shrink-0" />
            <Text size="xSmall" className="text-text-secondary">
              Nhan vao <span className="text-primary font-medium">bieu tuong ghi chu</span> de them yeu cau dac biet
            </Text>
          </div>
          
          {/* Cart Items */}
          <div className="flex flex-col gap-3">
            {Object.values(items)
              .sort((a, b) => b.createdAt - a.createdAt)
              .map((item) => (
                <Item
                  key={item.id}
                  item={item}
                  onIncrease={() => {
                    actions.increase(item.id)
                  }}
                  onDecrease={() => {
                    actions.decrease(item.id)
                  }}
                  onRemove={() => {
                    setDeleteId(item.id)
                  }}
                  onUpdateNote={() => {
                    setEditNoteId(item.id)
                    setOpenEdit(true)
                  }}
                />
              ))}
          </div>
        </div>
      )}
      <EditNoteSheet open={openEdit} onClose={() => setOpenEdit(false)} itemId={editNoteId} />
      <Portal>
        <Modal
          className="zaui-modal-title-left"
          visible={!!deleteId}
          title="Xoa mon nay?"
          unmountOnClose
          onClose={() => {
            setDeleteId('')
          }}
          children={
            <Text className="text-text-secondary">
              Ban co chac muon xoa mon an nay khoi gio hang?
            </Text>
          }
          actions={[
            {
              text: 'Huy',
              close: true,
            },
            {
              text: 'Xoa',
              danger: true,
              onClick: () => {
                actions.remove(deleteId)
                setDeleteId('')
              },
            },
          ]}
        />
      </Portal>
    </>
  )
}

type ItemProps = {
  item: CartItem
  onIncrease: () => void
  onDecrease: () => void
  onRemove: () => void
  onUpdateNote?: () => void
}

function Item({ item, onIncrease, onDecrease, onRemove, onUpdateNote }: ItemProps) {
  const ref = useRef<HTMLDivElement>(null)
  const { width } = useResizeObserver({ ref, box: 'border-box' })
  const [{ x }, api] = useSpring(() => ({ x: 0 }))
  const bind = useDrag(
    ({ last, offset: [ox] }) => {
      if (last) {
        const deleteOffset = (width || 0) + 12
        if (ox < -deleteOffset) {
          api.start({ x: -deleteOffset })
        } else {
          api.start({ x: 0 })
        }
      } else {
        api.start({ x: Math.min(ox, 0), immediate: true })
      }
    },
    {
      from: () => [x.get(), 0],
      axis: 'x',
      bounds: { left: -100, right: 0, top: 0, bottom: 0 },
      rubberband: true,
      preventScroll: true,
    },
  )
  
  return (
    <div className="relative">
      {/* Delete Action */}
      <div
        ref={ref}
        className={clsx([
          'absolute right-[1px] top-[1px] bottom-[1px] px-5 rounded-2xl flex justify-center items-center',
          'text-white font-semibold bg-red-500',
        ])}
        onClick={onRemove}
      >
        Xoa
      </div>
      
      {/* Card Content */}
      <animated.div
        {...bind()}
        style={{ x }}
        className="card-modern p-4 relative touch-pan-y"
      >
        <div className="flex gap-4">
          {/* Product Image */}
          <div className="relative shrink-0">
            <img 
              src={item.product.imageUrl} 
              alt={item.product.name} 
              className="w-20 h-20 object-cover rounded-xl" 
            />
            {/* Options Badge */}
            {item.size && (
              <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center">
                {item.size}
              </div>
            )}
          </div>
          
          {/* Content */}
          <div className="flex-1 min-w-0">
            {/* Name */}
            <Text size="large" className="font-semibold text-text line-clamp-1 mb-1">
              {item.product.name}
            </Text>
            
            {/* Options Tags */}
            <div className="flex flex-wrap gap-1.5 mb-2">
              {item.sugarLevel && (
                <span className="px-2 py-0.5 rounded-full bg-surface-elevated text-xs text-text-secondary">
                  {item.sugarLevel} duong
                </span>
              )}
              {item.iceLevel && (
                <span className="px-2 py-0.5 rounded-full bg-surface-elevated text-xs text-text-secondary">
                  {item.iceLevel}
                </span>
              )}
            </div>
            
            {/* Toppings */}
            {item.toppings && item.toppings.length > 0 && (
              <Text size="small" className="text-text-secondary line-clamp-1 mb-2">
                + {item.toppings.map((_) => _.name).join(', ')}
              </Text>
            )}
            
            {/* Note Button */}
            <button
              className="flex items-center gap-1.5 text-primary"
              onClick={(e) => {
                e.stopPropagation()
                onUpdateNote?.()
              }}
            >
              <IconPostNotif size={16} />
              <Text size="xSmall" className="text-primary">
                {item.note ? item.note : 'Them ghi chu'}
              </Text>
            </button>
          </div>
        </div>
        
        {/* Footer: Price & Quantity */}
        <div className="flex justify-between items-center mt-4 pt-4 border-t border-divider">
          <Text className="text-lg font-bold text-primary">
            {formatMoney(item.total)}
          </Text>
          
          {/* Quantity Controls */}
          <div className="flex items-center gap-3">
            <button
              className="qty-btn minus"
              onClick={(e) => {
                e.stopPropagation()
                if (item.quantity === 1) {
                  onRemove()
                } else {
                  onDecrease()
                }
              }}
            >
              <IconMinus size={16} />
            </button>
            <Text className="min-w-6 text-center font-semibold">{item.quantity}</Text>
            <button
              className="qty-btn plus"
              onClick={(e) => {
                e.stopPropagation()
                onIncrease()
              }}
            >
              <Icon icon="zi-plus" size={16} />
            </button>
          </div>
        </div>
      </animated.div>
    </div>
  )
}

function Empty() {
  const [, setTab] = useOrdersTab()
  return (
    <div className="empty-state">
      <img src={plateImage} className="empty-icon" alt="Empty cart" />
      <div className="empty-title">Gio hang trong</div>
      <div className="empty-desc">Hay them mon ban yeu thich vao gio hang</div>
      <Button 
        variant="primary" 
        size="medium" 
        className="mt-6 rounded-xl px-8" 
        onClick={() => setTab('orders')}
      >
        Xem don da goi
      </Button>
    </div>
  )
}