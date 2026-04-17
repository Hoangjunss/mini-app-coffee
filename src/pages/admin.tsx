import React from 'react'
import { Page, Tabs } from 'zmp-ui'
import { useIsAdmin } from '@/modules/admin/use-admin-auth'
import { AdminOrders } from '@/modules/admin/components/admin-order'


export default function AdminPage() {
  const isAdmin = useIsAdmin()

  // Nếu không phải admin → redirect
  if (!isAdmin) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p className="text-text-secondary">Bạn không có quyền truy cập trang này.</p>
      </div>
    )
  }

  return (
    <Page>
      <Tabs defaultActiveKey="orders">
        <Tabs.Tab key="orders" label="📋 Đơn hàng">
          <AdminOrders />
        </Tabs.Tab>
        
      </Tabs>
    </Page>
  )
}