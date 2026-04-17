import React from 'react'

export function MerchantCover({ coverUrl }: { coverUrl: string }) {
  return (
    <div className="relative h-[260px] overflow-hidden">
      {/* Background Image with Overlay */}
      <img 
        src={coverUrl} 
        className="absolute inset-0 w-full h-full object-cover object-center" 
        alt="Cover"
      />
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/60" />
      
      {/* Decorative Elements */}
      <div className="absolute top-4 right-4">
        <div className="badge-premium">
          Premium Coffee
        </div>
      </div>
      
      {/* Bottom Wave Effect */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg 
          viewBox="0 0 1440 60" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto"
          preserveAspectRatio="none"
        >
          <path 
            d="M0 60V30C240 10 480 0 720 10C960 20 1200 50 1440 30V60H0Z" 
            fill="#FFFBF7"
          />
        </svg>
      </div>
    </div>
  )
}