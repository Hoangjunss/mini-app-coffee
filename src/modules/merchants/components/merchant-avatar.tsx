import React from 'react'

export function MerchantAvatar({ avatarUrl }: { avatarUrl: string }) {
  return (
    <div className="relative inline-flex">
      {/* Outer Ring with Gradient */}
      <div className="p-1 bg-gradient-to-br from-primary to-secondary rounded-full shadow-medium">
        {/* White Border */}
        <div className="p-1 bg-white rounded-full">
          <img 
            src={avatarUrl} 
            className="w-[90px] h-[90px] rounded-full object-cover" 
            alt="Logo"
          />
        </div>
      </div>
      
      {/* Verified Badge */}
      <div className="absolute -bottom-1 -right-1 w-7 h-7 bg-primary rounded-full flex items-center justify-center border-2 border-white shadow-sm">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
    </div>
  )
}