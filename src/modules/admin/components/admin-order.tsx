import React, { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Button, Text } from 'zmp-ui'
import { request } from '@/utils/request'
import { ORDER_STATUS_LABELS } from '@/constants/coffee'
import { formatMoney, formatTime } from '@/utils/format'

// Status colors with modern gradients
const STATUS_STYLES: Record<string, { bg: string; text: string; icon: string }> = {
  PENDING:   { bg: 'bg-gradient-to-r from-amber-50 to-orange-50', text: 'text-amber-700', icon: '🕐' },
  CONFIRMED: { bg: 'bg-gradient-to-r from-blue-50 to-indigo-50', text: 'text-blue-700', icon: '✓' },
  BREWING:   { bg: 'bg-gradient-to-r from-purple-50 to-pink-50', text: 'text-purple-700', icon: '☕' },
  READY:     { bg: 'bg-gradient-to-r from-emerald-50 to-teal-50', text: 'text-emerald-700', icon: '🔔' },
  COMPLETED: { bg: 'bg-gradient-to-r from-gray-50 to-slate-50', text: 'text-gray-600', icon: '✔' },
  CANCELLED: { bg: 'bg-gradient-to-r from-red-50 to-rose-50', text: 'text-red-700', icon: '✗' },
}

const NEXT_STATUS: Record<string, string> = {
  PENDING:   'CONFIRMED',
  CONFIRMED: 'BREWING',
  BREWING:   'READY',
  READY:     'COMPLETED',
}

const ACTION_LABELS: Record<string, string> = {
  PENDING:   'Xac nhan',
  CONFIRMED: 'Bat dau pha',
  BREWING:   'San sang',
  READY:     'Hoan thanh',
}

export function AdminOrders() {
  const [filterStatus, setFilterStatus] = useState<string>('PENDING')
  const queryClient = useQueryClient()

  const { data: orders, isLoading } = useQuery({
    queryKey: ['admin/orders', filterStatus],
    queryFn: () => request<any[]>(`/admin/orders?status=${filterStatus}`),
    refetchInterval: 10000,
  })

  const updateStatus = useMutation({
    mutationFn: ({ id, status }: { id: string; status: string }) =>
      request(`/admin/orders/${id}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ status }),
        headers: { 'Content-Type': 'application/json' },
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin/orders'] })
    },
  })

  const statusFilters = ['PENDING', 'CONFIRMED', 'BREWING', 'READY', 'COMPLETED']

  // Mock data for demo
  const mockOrders = [
    {
      _id: '1',
      orderCode: 'ORD-001',
      createdAt: new Date().toISOString(),
      status: filterStatus,
      items: [
        { quantity: 2, productName: 'Cappuccino', size: 'M', sugarLevel: '50%', iceLevel: '70%', itemPrice: 55000 },
        { quantity: 1, productName: 'Croissant', itemPrice: 35000 },
      ],
      note: 'It duong hon',
      total: 145000,
      customer: { name: 'Nguyen Van A', phone: '0901234567' }
    },
    {
      _id: '2',
      orderCode: 'ORD-002',
      createdAt: new Date(Date.now() - 300000).toISOString(),
      status: filterStatus,
      items: [
        { quantity: 1, productName: 'Latte', size: 'L', sugarLevel: '100%', iceLevel: '100%', itemPrice: 65000 },
      ],
      total: 65000,
      customer: { name: 'Tran Thi B', phone: '0912345678' }
    },
  ]

  const displayOrders = orders || mockOrders

  return (
    <div className="min-h-screen bg-gradient-to-b from-coffee-50/50 to-cream">
      {/* Header Stats */}
      <div className="p-4 grid grid-cols-3 gap-3">
        {[
          { label: 'Cho xu ly', count: 5, color: 'from-amber-500 to-orange-500' },
          { label: 'Dang pha', count: 3, color: 'from-purple-500 to-pink-500' },
          { label: 'San sang', count: 2, color: 'from-emerald-500 to-teal-500' },
        ].map((stat) => (
          <div key={stat.label} className="bg-white rounded-2xl p-3 shadow-sm border border-coffee-100">
            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-2`}>
              <span className="text-white font-bold text-lg">{stat.count}</span>
            </div>
            <Text size="xSmall" className="text-coffee-500">{stat.label}</Text>
          </div>
        ))}
      </div>

      {/* Filter tabs */}
      <div className="px-4 mb-4">
        <div className="flex overflow-x-auto gap-2 pb-2 hide-scrollbar">
          {statusFilters.map((status) => {
            const style = STATUS_STYLES[status]
            const isActive = filterStatus === status
            return (
              <button
                key={status}
                onClick={() => setFilterStatus(status)}
                className={`
                  shrink-0 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-300
                  ${isActive 
                    ? 'bg-gradient-to-r from-coffee-600 to-coffee-700 text-white shadow-lg shadow-coffee-600/30' 
                    : `${style.bg} ${style.text} border border-coffee-100`}
                `}
              >
                <span className="mr-1.5">{style.icon}</span>
                {ORDER_STATUS_LABELS[status] || status}
              </button>
            )
          })}
        </div>
      </div>

      {/* Orders List */}
      <div className="px-4 pb-24 space-y-3">
        {isLoading && (
          <div className="flex flex-col items-center justify-center py-16">
            <div className="w-12 h-12 border-4 border-coffee-200 border-t-coffee-600 rounded-full animate-spin mb-4" />
            <Text className="text-coffee-500">Dang tai...</Text>
          </div>
        )}

        {!isLoading && displayOrders?.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16">
            <div className="w-20 h-20 bg-coffee-100 rounded-full flex items-center justify-center mb-4">
              <svg className="w-10 h-10 text-coffee-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
            <Text className="text-coffee-500 font-medium">Khong co don hang</Text>
            <Text size="xSmall" className="text-coffee-400 mt-1">Cac don hang moi se hien thi o day</Text>
          </div>
        )}

        {displayOrders?.map((order) => {
          const style = STATUS_STYLES[order.status] || STATUS_STYLES.PENDING
          return (
            <div 
              key={order._id} 
              className="bg-white rounded-2xl shadow-sm border border-coffee-100 overflow-hidden hover:shadow-md transition-shadow duration-300"
            >
              {/* Order Header */}
              <div className={`${style.bg} px-4 py-3 flex justify-between items-center`}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
                    <span className="text-lg">{style.icon}</span>
                  </div>
                  <div>
                    <Text className="font-bold text-coffee-900">{order.orderCode}</Text>
                    <Text size="xxSmall" className="text-coffee-500">
                      {formatTime(order.createdAt, 'DD/MM/YYYY HH:mm:ss')}
                    </Text>
                  </div>
                </div>
                <span className={`px-3 py-1.5 rounded-full text-xs font-semibold ${style.bg} ${style.text} border border-current/20`}>
                  {ORDER_STATUS_LABELS[order.status]}
                </span>
              </div>

              {/* Customer Info */}
              {order.customer && (
                <div className="px-4 py-3 border-b border-coffee-50 flex items-center gap-3">
                  <div className="w-8 h-8 bg-coffee-100 rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4 text-coffee-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                  <div>
                    <Text size="small" className="font-medium text-coffee-800">{order.customer.name}</Text>
                    <Text size="xxSmall" className="text-coffee-500">{order.customer.phone}</Text>
                  </div>
                </div>
              )}

              {/* Order Items */}
              <div className="px-4 py-3 space-y-2">
                {order.items.map((item: any, idx: number) => (
                  <div key={idx} className="flex justify-between items-start">
                    <div className="flex items-start gap-2">
                      <span className="w-6 h-6 bg-coffee-100 rounded-lg flex items-center justify-center text-xs font-bold text-coffee-600 shrink-0">
                        {item.quantity}
                      </span>
                      <div>
                        <Text size="small" className="font-medium text-coffee-800">{item.productName}</Text>
                        {(item.size || item.sugarLevel || item.iceLevel) && (
                          <Text size="xxSmall" className="text-coffee-400">
                            {[item.size, item.sugarLevel && `Duong ${item.sugarLevel}`, item.iceLevel && `Da ${item.iceLevel}`].filter(Boolean).join(' - ')}
                          </Text>
                        )}
                      </div>
                    </div>
                    <Text size="small" className="font-semibold text-coffee-700">{formatMoney(item.itemPrice)}</Text>
                  </div>
                ))}
              </div>

              {/* Note */}
              {order.note && (
                <div className="mx-4 mb-3 bg-amber-50 rounded-xl px-3 py-2 flex items-start gap-2">
                  <svg className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                  <Text size="xSmall" className="text-amber-700">{order.note}</Text>
                </div>
              )}

              {/* Footer */}
              <div className="px-4 py-3 bg-coffee-50/50 flex justify-between items-center">
                <div>
                  <Text size="xxSmall" className="text-coffee-400">Tong cong</Text>
                  <Text className="font-bold text-lg text-coffee-800">{formatMoney(order.total)}</Text>
                </div>
                {NEXT_STATUS[order.status] && (
                  <Button
                    size="small"
                    loading={updateStatus.isPending}
                    onClick={() => updateStatus.mutate({ id: order._id, status: NEXT_STATUS[order.status] })}
                    className="bg-gradient-to-r from-coffee-600 to-coffee-700 text-white rounded-xl px-5 py-2.5 font-semibold shadow-lg shadow-coffee-600/20 hover:shadow-xl transition-all"
                  >
                    {ACTION_LABELS[order.status]}
                  </Button>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}