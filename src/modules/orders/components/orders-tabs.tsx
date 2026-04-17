import React from 'react'
import { Tabs as UITabs, Text } from 'zmp-ui'

import { Badge } from '@/components'

import { useCart } from '../use-cart'
import { useOrders } from '../use-orders'
import { OrderTabType, useOrdersTab } from '../use-orders-tab'

export function OrdersTabs() {
  const [tab, setTab] = useOrdersTab()
  const { data } = useOrders()
  const { items } = useCart()
  
  function handleChangeTab(tab: string) {
    setTab(tab as OrderTabType)
  }

  const cartCount = Object.values(items).reduce((acc, item) => acc + item.quantity, 0)
  const ordersCount =
    data?.orders?.reduce((acc, order) => acc + order.items.reduce((xa, or) => xa + or.quantity, 0), 0) || 0

  return (
    <div className="px-4 pb-3">
      <UITabs activeKey={tab} onChange={handleChangeTab} className="zaui-tabs-fluid">
        <UITabs.Tab
          key="cart"
          label={
            <span className="flex items-center justify-center gap-2">
              <span>Dang chon</span>
              {cartCount > 0 && (
                <span className={`
                  min-w-5 h-5 px-1.5 rounded-full text-xs font-bold flex items-center justify-center
                  ${tab === 'cart' ? 'bg-primary text-white' : 'bg-text-subtle/20 text-text-subtle'}
                `}>
                  {cartCount}
                </span>
              )}
            </span>
          }
        />
        <UITabs.Tab
          key="orders"
          label={
            <span className="flex items-center justify-center gap-2">
              <span>Da goi</span>
              {ordersCount > 0 && (
                <span className={`
                  min-w-5 h-5 px-1.5 rounded-full text-xs font-bold flex items-center justify-center
                  ${tab === 'orders' ? 'bg-primary text-white' : 'bg-text-subtle/20 text-text-subtle'}
                `}>
                  {ordersCount}
                </span>
              )}
            </span>
          }
        />
      </UITabs>
    </div>
  )
}