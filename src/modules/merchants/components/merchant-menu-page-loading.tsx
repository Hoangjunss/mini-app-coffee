import React from 'react'

export function MerchantMenuPageLoading() {
  return (
    <div className="fixed top-0 left-0 right-0 overflow-hidden bg-background">
      {/* Header Skeleton */}
      <div className="bg-surface inset-top border-b border-border">
        <div className="h-14 px-5 flex items-center gap-3">
          <div className="skeleton w-9 h-9 rounded-full" />
          <div className="flex-1">
            <div className="skeleton h-4 w-32 mb-2 rounded-lg" />
            <div className="skeleton h-3 w-16 rounded-lg" />
          </div>
          <div className="skeleton w-10 h-10 rounded-full" />
        </div>
        
        {/* Category Chips Skeleton */}
        <div className="py-3 px-4 flex gap-3 overflow-hidden">
          <div className="skeleton shrink-0 h-10 w-24 rounded-full" />
          <div className="skeleton shrink-0 h-10 w-32 rounded-full" />
          <div className="skeleton shrink-0 h-10 w-28 rounded-full" />
          <div className="skeleton shrink-0 h-10 w-20 rounded-full" />
        </div>
      </div>
      
      {/* Content Skeleton */}
      <div className="px-4 pt-6">
        {/* Section Header */}
        <div className="skeleton h-6 w-40 rounded-lg mb-4 ml-4" />
        
        {/* Products Grid */}
        <div className="grid grid-cols-2 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="card-modern overflow-hidden">
              <div className="skeleton aspect-[4/3]" />
              <div className="p-4">
                <div className="skeleton h-5 w-3/4 mb-2 rounded-lg" />
                <div className="skeleton h-3 w-full mb-1 rounded-lg" />
                <div className="skeleton h-3 w-2/3 mb-3 rounded-lg" />
                <div className="skeleton h-5 w-20 rounded-lg" />
              </div>
            </div>
          ))}
        </div>
        
        {/* Second Section */}
        <div className="skeleton h-6 w-36 rounded-lg mt-8 mb-4 ml-4" />
        <div className="grid grid-cols-2 gap-4">
          {[5, 6].map((i) => (
            <div key={i} className="card-modern overflow-hidden">
              <div className="skeleton aspect-[4/3]" />
              <div className="p-4">
                <div className="skeleton h-5 w-3/4 mb-2 rounded-lg" />
                <div className="skeleton h-3 w-full mb-1 rounded-lg" />
                <div className="skeleton h-3 w-2/3 mb-3 rounded-lg" />
                <div className="skeleton h-5 w-20 rounded-lg" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}