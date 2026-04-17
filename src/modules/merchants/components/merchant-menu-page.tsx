import React, { Suspense, useEffect, useId } from 'react'
import { Header, Text } from 'zmp-ui'

import { ChipListRef } from '@/components/chip-list'
import { MerchantNotFoundError } from '@/constants/errors'
import { CartFloatingCounter } from '@/modules/orders/components/cart-floating-counter'
import { ProductItem } from '@/modules/products/components'
import { useMenu } from '@/modules/products/use-menu'

import { useMerchant } from '../use-merchant'
import { MenuEmpty } from './menu-empty'
import { MerchantMenuPageLoading } from './merchant-menu-page-loading'

const ChipList = React.lazy(() => import('@/components/chip-list'))

export function MerchantMenuPage() {
  const { data: merchant, isLoading: merchantLoading } = useMerchant()
  const { data: menu, isLoading: menuLoading } = useMenu()

  const id = useId()

  const isLoading = merchantLoading || menuLoading

  const chipListRef = React.useRef<ChipListRef<React.Key>>(null)
  const scrollingRef = React.useRef<boolean>(false)
  const contentRef = React.useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (menu && menu.length > 0) {
      chipListRef.current?.setActive(menu[0].category.id)
    }
  }, [menu])

  if (isLoading) return <MerchantMenuPageLoading />
  if (!merchant) throw new MerchantNotFoundError()

  const isEmpty = !menu || menu.length === 0

  function handleScroll(e: React.UIEvent<HTMLDivElement>) {
    if (scrollingRef.current) return
    const target = e.target as HTMLDivElement
    const sections = target.querySelectorAll('[data-section-id]')
    const headerOffset = 120

    for (let i = 0; i < sections.length; i++) {
      const section = sections[i] as HTMLElement
      const rect = section.getBoundingClientRect()
      if (rect.top <= headerOffset && rect.bottom > headerOffset) {
        const sectionId = section.dataset.sectionId
        if (sectionId) {
          chipListRef.current?.setActive(Number(sectionId))
        }
        break
      }
    }
  }

  function scrollToSection(categoryId: React.Key) {
    const section = document.querySelector(`[data-section-id="${categoryId}"]`)
    if (section && contentRef.current) {
      scrollingRef.current = true
      const headerOffset = 116
      const elementPosition = section.getBoundingClientRect().top
      const offsetPosition = contentRef.current.scrollTop + elementPosition - headerOffset

      contentRef.current.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      })

      setTimeout(() => {
        scrollingRef.current = false
      }, 500)
    }
  }

  return (
    <div className="fixed inset-0 flex flex-col bg-background">
      {/* Fixed Header */}
      <div className="bg-surface z-20 border-b border-border">
        <div className="inset-top" />
        {/* Store Name Header */}
        <div className="h-14 px-5 flex items-center">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <img 
              src={merchant.logoUrl} 
              alt={merchant.name}
              className="w-9 h-9 rounded-full object-cover border-2 border-primary/20"
            />
            <div className="min-w-0 flex-1">
              <Text className="font-semibold text-text truncate">{merchant.name}</Text>
              <Text size="xSmall" className="text-primary">Dang mo cua</Text>
            </div>
          </div>
          {/* Search Icon */}
          <button className="w-10 h-10 rounded-full bg-surface-elevated flex items-center justify-center">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-text-secondary">
              <path d="M21 21L15.5 15.5M17 10C17 13.866 13.866 17 10 17C6.13401 17 3 13.866 3 10C3 6.13401 6.13401 3 10 3C13.866 3 17 6.13401 17 10Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>
        </div>
        
        {/* Category Chips */}
        {!isEmpty && (
          <div className="py-3 border-t border-divider">
            <Suspense fallback={<div className="h-10" />}>
              <ChipList
                ref={chipListRef}
                options={menu.map((item) => ({
                  value: item.category.id,
                  label: item.category.name,
                }))}
                onChange={(option) => scrollToSection(option.value)}
                className="category-chips"
              />
            </Suspense>
          </div>
        )}
      </div>

      {/* Scrollable Content */}
      <div 
        ref={contentRef}
        className="flex-1 overflow-y-auto hide-scrollbar"
        onScroll={handleScroll}
      >
        {isEmpty ? (
          <MenuEmpty />
        ) : (
          <div className="px-4 pb-32">
            {menu.map((section) => (
              <div 
                key={section.category.id} 
                data-section-id={section.category.id}
                className="pt-6"
              >
                {/* Section Header */}
                <div className="mb-4">
                  <h2 className="section-header">{section.category.name}</h2>
                  {section.category.description && (
                    <Text size="small" className="text-text-secondary mt-1 ml-4">
                      {section.category.description}
                    </Text>
                  )}
                </div>
                
                {/* Products Grid */}
                <div className="grid grid-cols-2 gap-4">
                  {section.products
                    .filter((product) => product.status !== 'INACTIVE')
                    .map((product) => (
                      <ProductItem key={product.id} item={product} />
                    ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Floating Cart */}
      <CartFloatingCounter />
    </div>
  )
}