import React, { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Button, List,  Text } from 'zmp-ui'
import { request } from '@/utils/request'
import { ORDER_STATUS_LABELS } from '@/constants/coffee'
import { formatMoney, formatTime } from '@/utils/format'

// Màu tag theo trạng thái
const STATUS_COLORS: Record<string, string> = {
  PENDING:   'warning',
  CONFIRMED: 'primary',
  BREWING:   'primary',
  READY:     'success',
  COMPLETED: 'neutral',
  CANCELLED: 'error',
}

// Bước tiếp theo cho từng trạng thái
const NEXT_STATUS: Record<string, string> = {
  PENDING:   'CONFIRMED',
  CONFIRMED: 'BREWING',
  BREWING:   'READY',
  READY:     'COMPLETED',
}

export function AdminOrders() {
  const [filterStatus, setFilterStatus] = useState<string>('PENDING')
  const queryClient = useQueryClient()

  // Lấy danh sách đơn hàng
  const { data: orders, isLoading } = useQuery({
    queryKey: ['admin/orders', filterStatus],
    queryFn: () => request<any[]>(`/admin/orders?status=${filterStatus}`),
    refetchInterval: 10000,  // Tự động refresh mỗi 10 giây
  })

  // Mutation: cập nhật trạng thái đơn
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

  return (
    <div>
      {/* Filter tabs */}
      <div className="flex overflow-x-auto gap-2 p-3 border-b border-divider hide-scrollbar">
        {statusFilters.map((status) => (
          <button
            key={status}
            onClick={() => setFilterStatus(status)}
            className={`
              shrink-0 px-3 py-1.5 rounded-full text-sm border transition-all
              ${filterStatus === status
                ? 'bg-primary text-white border-primary'
                : 'border-border text-text-secondary'}
            `}
          >
            {ORDER_STATUS_LABELS[status]}
          </button>
        ))}
      </div>

      {/* Danh sách đơn hàng */}
      {isLoading && <div className="p-4 text-center text-text-subtle">Đang tải...</div>}
      {!isLoading && orders?.length === 0 && (
        <div className="p-8 text-center text-text-subtle">Không có đơn hàng</div>
      )}

      <div className="space-y-2 p-3">
        {orders?.map((order) => (
          <div key={order._id} className="bg-white rounded-xl shadow-sm border border-border p-4">
            {/* Header đơn hàng */}
            <div className="flex justify-between items-start mb-3">
              <div>
                <Text className="font-bold">{order.orderCode}</Text>
                <Text size="small" className="text-text-subtle">
                  {formatTime(order.createdAt, 'DD/MM/YYYY HH:mm:ss')}
                </Text>
              </div>
              <span className={`px-2 py-1 rounded-full text-xs font-medium
                ${order.status === 'PENDING' ? 'bg-orange-100 text-orange-600' :
                  order.status === 'BREWING' ? 'bg-blue-100 text-blue-600' :
                  order.status === 'COMPLETED' ? 'bg-green-100 text-green-600' :
                  'bg-gray-100 text-gray-600'}`}>
                {ORDER_STATUS_LABELS[order.status]}
              </span>
            </div>

            {/* Danh sách món */}
            <div className="space-y-1 mb-3">
              {order.items.map((item: any, idx: number) => (
                <div key={idx} className="text-sm flex justify-between">
                  <span className="text-text">
                    x{item.quantity} {item.productName}
                    {item.size && ` [${item.size}]`}
                    {item.sugarLevel && ` đường ${item.sugarLevel}`}
                    {item.iceLevel && ` đá ${item.iceLevel}`}
                  </span>
                  <span className="text-primary font-medium">{formatMoney(item.itemPrice)}</span>
                </div>
              ))}
            </div>

            {/* Ghi chú */}
            {order.note && (
              <div className="text-sm text-text-secondary bg-amber-50 rounded-lg px-3 py-2 mb-3">
                📝 {order.note}
              </div>
            )}

            {/* Footer: tổng tiền + nút action */}
            <div className="flex justify-between items-center pt-3 border-t border-divider">
              <Text className="font-bold text-primary">{formatMoney(order.total)}</Text>
              {NEXT_STATUS[order.status] && (
                <Button
                  size="small"
                  variant="primary"
                  loading={updateStatus.isPending}
                  onClick={() => updateStatus.mutate({ id: order._id, status: NEXT_STATUS[order.status] })}
                >
                  {order.status === 'PENDING' ? '✅ Xác nhận' :
                   order.status === 'CONFIRMED' ? '☕ Bắt đầu pha' :
                   order.status === 'BREWING' ? '🛎️ Sẵn sàng' :
                   '✔️ Hoàn thành'}
                </Button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}