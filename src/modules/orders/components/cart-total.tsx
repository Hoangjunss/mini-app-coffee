import React, { useRef } from 'react'
import { useResizeObserver } from 'usehooks-ts'
import { Button, Text, useNavigate, useSnackbar } from 'zmp-ui'

import { Routes } from '@/constants/routes'
import { formatMoney } from '@/utils/format'

import { useCart } from '../use-cart'
import { useOrderSessionActions } from '../use-order-session'
import { useSubmitOrder } from '../use-orders'

export function CartTotal() {
  const snackbar = useSnackbar()
  const { items, total, actions } = useCart()
  const ref = useRef<HTMLDivElement>(null)
  const { height } = useResizeObserver({ ref, box: 'border-box' })
  const navigate = useNavigate()

  const orderMutation = useSubmitOrder()
  const orderSessionActions = useOrderSessionActions()

  const itemCount = Object.values(items).reduce((acc, item) => acc + item.quantity, 0)

  function handleCheckoutCart() {
    orderMutation.mutate(
      {
        items: Object.values(items).map((item) => ({
          productId: item.product.id,
          quantity: item.quantity,
          note: item.note || '',
          toppingIds: item.toppings?.map((t) => t.id) || [],
        })),
      },
      {
        onSuccess: (data) => {
          orderSessionActions.setId(data.orderSessionId)
          actions.clear()
          snackbar.openSnackbar({
            type: 'success',
            text: 'Goi mon thanh cong!',
          })
          navigate(Routes.merchant.orders(), { animate: false, replace: true })
        },
        onError() {
          snackbar.openSnackbar({
            type: 'error',
            text: 'Khong the goi mon. Vui long thu lai!',
          })
        },
      },
    )
  }

  if (Object.keys(items).length === 0) return null

  return (
    <>
      <div style={{ height: (height || 0) + 20 }} />
      <div 
        ref={ref}
        className="fixed bottom-0 left-0 right-0 with-bottom-nav bg-surface border-t border-border"
        style={{
          boxShadow: '0 -8px 32px rgba(0, 0, 0, 0.08)',
        }}
      >
        <div className="p-5">
          {/* Summary Row */}
          <div className="flex justify-between items-center mb-4">
            <div>
              <Text className="text-text-secondary text-sm">Tong cong ({itemCount} mon)</Text>
              <Text className="text-2xl font-bold text-primary mt-0.5">
                {formatMoney(total)}
              </Text>
            </div>
            
            {/* Order Info */}
            <div className="text-right">
              <Text size="xSmall" className="text-text-subtle">
                Chua bao gom VAT
              </Text>
            </div>
          </div>
          
          {/* Checkout Button */}
          <Button 
            fullWidth 
            size="large" 
            onClick={handleCheckoutCart} 
            loading={orderMutation.isPending}
            className="h-14 text-base font-semibold rounded-2xl"
          >
            <span className="flex items-center justify-center gap-2">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Xac nhan goi mon
            </span>
          </Button>
        </div>
      </div>
    </>
  )
}