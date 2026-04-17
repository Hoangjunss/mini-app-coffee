import React, { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Text } from 'zmp-ui'
import { request } from '@/utils/request'
import { formatMoney } from '@/utils/format'

type StatsData = {
  totalRevenue: number
  totalOrders: number
  avgOrderValue: number
  topProducts: { name: string; quantity: number; revenue: number }[]
  revenueByDay: { date: string; revenue: number }[]
}

const MOCK_STATS: StatsData = {
  totalRevenue: 15750000,
  totalOrders: 287,
  avgOrderValue: 54878,
  topProducts: [
    { name: 'Cappuccino', quantity: 89, revenue: 4895000 },
    { name: 'Latte', quantity: 76, revenue: 3800000 },
    { name: 'Americano', quantity: 54, revenue: 2430000 },
    { name: 'Tra Dao', quantity: 43, revenue: 1720000 },
    { name: 'Croissant', quantity: 38, revenue: 1330000 },
  ],
  revenueByDay: [
    { date: 'T2', revenue: 2100000 },
    { date: 'T3', revenue: 1850000 },
    { date: 'T4', revenue: 2400000 },
    { date: 'T5', revenue: 2800000 },
    { date: 'T6', revenue: 3200000 },
    { date: 'T7', revenue: 2100000 },
    { date: 'CN', revenue: 1300000 },
  ],
}

const TIME_FILTERS = [
  { id: 'today', label: 'Hom nay' },
  { id: 'week', label: '7 ngay' },
  { id: 'month', label: '30 ngay' },
  { id: 'year', label: 'Nam nay' },
]

export function AdminStats() {
  const [timeFilter, setTimeFilter] = useState('week')

  const { data: stats = MOCK_STATS, isLoading } = useQuery({
    queryKey: ['admin/stats', timeFilter],
    queryFn: () => request<StatsData>(`/admin/stats?period=${timeFilter}`),
    placeholderData: MOCK_STATS,
  })

  const maxRevenue = Math.max(...stats.revenueByDay.map(d => d.revenue))

  return (
    <div className="min-h-screen bg-gradient-to-b from-coffee-50/50 to-cream pb-24">
      {/* Header */}
      <div className="bg-gradient-to-br from-coffee-700 via-coffee-800 to-coffee-900 text-white p-6 pb-24 -mb-16">
        <Text className="text-sm text-coffee-200 mb-1">Tong quan</Text>
        <Text className="text-3xl font-bold">{formatMoney(stats.totalRevenue)}</Text>
        <Text size="xSmall" className="text-coffee-300 mt-1">Doanh thu {TIME_FILTERS.find(f => f.id === timeFilter)?.label.toLowerCase()}</Text>

        {/* Time Filter */}
        <div className="flex gap-2 mt-4">
          {TIME_FILTERS.map(filter => (
            <button
              key={filter.id}
              onClick={() => setTimeFilter(filter.id)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                timeFilter === filter.id
                  ? 'bg-white text-coffee-800'
                  : 'bg-white/10 text-white/80 hover:bg-white/20'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      {/* Stats Cards */}
      <div className="px-4 grid grid-cols-2 gap-3 relative z-10">
        <StatCard
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          }
          label="Don hang"
          value={stats.totalOrders.toString()}
          trend="+12%"
          trendUp
        />
        <StatCard
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          }
          label="TB/don"
          value={formatMoney(stats.avgOrderValue)}
          trend="+5%"
          trendUp
        />
      </div>

      {/* Revenue Chart */}
      <div className="mx-4 mt-6 bg-white rounded-2xl border border-coffee-100 p-4">
        <Text className="font-semibold text-coffee-800 mb-4">Doanh thu theo ngay</Text>
        
        <div className="flex items-end gap-2 h-40">
          {stats.revenueByDay.map((day, idx) => {
            const height = (day.revenue / maxRevenue) * 100
            return (
              <div key={idx} className="flex-1 flex flex-col items-center">
                <div 
                  className="w-full bg-gradient-to-t from-coffee-600 to-coffee-400 rounded-t-lg transition-all duration-500"
                  style={{ height: `${height}%` }}
                />
                <Text size="xxSmall" className="text-coffee-400 mt-2">{day.date}</Text>
              </div>
            )
          })}
        </div>
      </div>

      {/* Top Products */}
      <div className="mx-4 mt-6 bg-white rounded-2xl border border-coffee-100 p-4">
        <Text className="font-semibold text-coffee-800 mb-4">San pham ban chay</Text>
        
        <div className="space-y-3">
          {stats.topProducts.map((product, idx) => (
            <div key={idx} className="flex items-center gap-3">
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm ${
                idx === 0 ? 'bg-gradient-to-br from-yellow-400 to-orange-500 text-white' :
                idx === 1 ? 'bg-gradient-to-br from-gray-300 to-gray-400 text-white' :
                idx === 2 ? 'bg-gradient-to-br from-amber-600 to-amber-700 text-white' :
                'bg-coffee-100 text-coffee-600'
              }`}>
                {idx + 1}
              </div>
              <div className="flex-1 min-w-0">
                <Text size="small" className="font-medium text-coffee-800 truncate">{product.name}</Text>
                <Text size="xxSmall" className="text-coffee-400">{product.quantity} ly</Text>
              </div>
              <Text className="font-semibold text-coffee-700">{formatMoney(product.revenue)}</Text>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mx-4 mt-6 grid grid-cols-2 gap-3">
        <QuickActionCard
          icon={
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
          }
          label="Xuat bao cao"
          onClick={() => {}}
        />
        <QuickActionCard
          icon={
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          }
          label="Lich su"
          onClick={() => {}}
        />
      </div>

      {isLoading && (
        <div className="fixed inset-0 bg-white/50 flex items-center justify-center z-50">
          <div className="w-10 h-10 border-4 border-coffee-200 border-t-coffee-600 rounded-full animate-spin" />
        </div>
      )}
    </div>
  )
}

function StatCard({ icon, label, value, trend, trendUp }: { 
  icon: React.ReactNode
  label: string
  value: string
  trend: string
  trendUp: boolean
}) {
  return (
    <div className="bg-white rounded-2xl border border-coffee-100 p-4 shadow-sm">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 bg-gradient-to-br from-coffee-100 to-coffee-200 rounded-xl flex items-center justify-center text-coffee-600">
          {icon}
        </div>
        <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
          trendUp ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'
        }`}>
          {trend}
        </span>
      </div>
      <Text size="xSmall" className="text-coffee-400">{label}</Text>
      <Text className="text-xl font-bold text-coffee-800">{value}</Text>
    </div>
  )
}

function QuickActionCard({ icon, label, onClick }: { icon: React.ReactNode; label: string; onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className="bg-white rounded-2xl border border-coffee-100 p-4 flex items-center gap-3 hover:shadow-md transition-all active:scale-98"
    >
      <div className="w-12 h-12 bg-gradient-to-br from-coffee-600 to-coffee-700 rounded-xl flex items-center justify-center text-white">
        {icon}
      </div>
      <Text className="font-medium text-coffee-700">{label}</Text>
    </button>
  )
}