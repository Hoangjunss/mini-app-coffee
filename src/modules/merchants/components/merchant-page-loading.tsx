import React from 'react'

export function MerchantPageLoading() {
  return (
    <div className="min-h-screen bg-background">
      {/* Cover Skeleton */}
      <div className="relative">
        <div className="skeleton h-[260px] rounded-none" />
        {/* Avatar Skeleton */}
        <div className="absolute left-1/2 -translate-x-1/2 -bottom-12">
          <div className="p-1 bg-white rounded-full shadow-medium">
            <div className="skeleton w-[92px] h-[92px] rounded-full" />
          </div>
        </div>
      </div>
      
      {/* Content Skeleton */}
      <div className="pt-16 px-5">
        {/* Name */}
        <div className="flex flex-col items-center mb-8">
          <div className="skeleton h-8 w-48 mb-2 rounded-lg" />
          <div className="skeleton h-6 w-32 rounded-full" />
        </div>
        
        {/* Description Card */}
        <div className="card-modern p-5 mb-5">
          <div className="flex items-center gap-2 mb-3">
            <div className="skeleton w-8 h-8 rounded-full" />
            <div className="skeleton h-5 w-24 rounded-lg" />
          </div>
          <div className="skeleton h-4 w-full mb-2 rounded-lg" />
          <div className="skeleton h-4 w-4/5 mb-2 rounded-lg" />
          <div className="skeleton h-4 w-2/3 rounded-lg" />
        </div>
        
        {/* Location Card */}
        <div className="card-modern p-5">
          <div className="flex items-center gap-2 mb-4">
            <div className="skeleton w-8 h-8 rounded-full" />
            <div className="skeleton h-5 w-20 rounded-lg" />
          </div>
          <div className="skeleton h-4 w-full mb-2 rounded-lg" />
          <div className="skeleton h-4 w-3/4 rounded-lg" />
          <div className="skeleton h-12 w-full mt-4 rounded-xl" />
        </div>
      </div>
    </div>
  )
}