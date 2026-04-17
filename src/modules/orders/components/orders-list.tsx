import React from 'react'
import { Button, Text } from 'zmp-ui'

import plateImage from '@/static/images/plate.svg'

import { useOrders } from '../use-orders'
import { OrdersItem } from './orders-item'
import { useOrdersTab } from '../use-orders-tab'

export function OrdersList() {
  const { data } = useOrders()
  if (!data?.orders?.length) return <OrdersEmpty />
  return (
    <div className="space-y-3 px-4">
      {data.orders.map((order, index) => (
        <OrdersItem key={order.id} order={order} num={data.orders.length - index} />
      ))}
    </div>
  )
}

export function OrdersEmpty() {
  const [, setTab] = useOrdersTab()
  return (
    <div className="empty-state">
      <div className="relative">
        <img src={plateImage} className="empty-icon" alt="No orders" />
        <div className="absolute -top-4 -left-4 w-8 h-8 rounded-full bg-secondary/10" />
        <div className="absolute -bottom-2 -right-6 w-12 h-12 rounded-full bg-primary/5" />
      </div>
      <div className="empty-title">Chua co don hang</div>
      <div className="empty-desc">Ban chua goi mon nao. Hay bat dau them mon vao gio hang!</div>
      <Button 
        variant="primary" 
        size="medium" 
        className="mt-6 rounded-xl px-8" 
        onClick={() => setTab('cart')}
      >
        Xem gio hang
      </Button>
    </div>
  )
}