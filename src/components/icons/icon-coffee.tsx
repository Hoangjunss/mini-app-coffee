import React from 'react'
import { SvgIconProps } from './types'

export function IconCoffee({ size = 24, ...props }: SvgIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width={size} height={size} {...props}>
      <path d="M18 8H19C20.1 8 21 8.9 21 10V12C21 13.1 20.1 14 19 14H18V8Z" stroke="currentColor" strokeWidth="1.5" fill="none"/>
      <path d="M4 8H18V16C18 17.1 17.1 18 16 18H6C4.9 18 4 17.1 4 16V8Z" stroke="currentColor" strokeWidth="1.5" fill="none"/>
      <path d="M7 5L8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M12 5L13 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M4 5L5 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M17 5L16 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <circle cx="18.5" cy="11.5" r="1.5" fill="currentColor"/>
    </svg>
  )
}