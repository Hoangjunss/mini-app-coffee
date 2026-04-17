import React from 'react'
import { Text } from 'zmp-ui'

import plateImage from '@/static/images/plate.svg'

export function MenuEmpty() {
  return (
    <div className="empty-state mt-20">
      <div className="relative">
        <img src={plateImage} className="empty-icon" alt="Empty menu" />
        {/* Decorative circles */}
        <div className="absolute -top-4 -left-4 w-8 h-8 rounded-full bg-primary/5" />
        <div className="absolute -bottom-2 -right-6 w-12 h-12 rounded-full bg-secondary/10" />
      </div>
      <div className="empty-title">Menu dang trong</div>
      <div className="empty-desc">Quan dang cap nhat menu. Vui long quay lai sau!</div>
    </div>
  )
}