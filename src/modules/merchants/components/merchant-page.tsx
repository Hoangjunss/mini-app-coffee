import React from 'react'
import { Button, Icon, Text } from 'zmp-ui'
import { useInView } from 'react-intersection-observer'

import { IconLocationSolid, IconOAVerified } from '@/components/icons'
import { MerchantNotFoundError } from '@/constants/errors'
import { useFollowOA, useOA } from '@/modules/oa/use-oa'

import { useMerchant } from '../use-merchant'
import { MerchantAvatar } from './merchant-avatar'
import { MerchantCover } from './merchant-cover'
import { MerchantPageLoading } from './merchant-page-loading'

export function MerchantPage() {
  const { data: merchant, isLoading } = useMerchant()
  const { data: merchantOA } = useOA()
  const followOA = useFollowOA()
  const { ref, inView } = useInView({ threshold: 0.5 })

  if (isLoading) return <MerchantPageLoading />
  if (!merchant) throw new MerchantNotFoundError()

  return (
    <div className="bg-background min-h-screen">
      {/* Hero Section */}
      <div className="relative">
        <MerchantCover coverUrl={merchant.coverUrl} />
        
        {/* Avatar - positioned to overlap */}
        <div className="absolute left-1/2 -translate-x-1/2 -bottom-12">
          <MerchantAvatar avatarUrl={merchant.logoUrl} />
        </div>
        
        {/* OA Follow Banner */}
        {merchantOA && !merchantOA.followed && (
          <div className="absolute bottom-20 left-4 right-4">
            <div className="glass rounded-2xl p-4 flex items-center gap-3">
              <img 
                src={merchantOA.oa.avatarUrl} 
                className="w-12 h-12 rounded-full border-2 border-white" 
                alt="OA Avatar"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1">
                  <Text className="font-semibold text-text truncate">{merchantOA.oa.name}</Text>
                  <IconOAVerified size={16} />
                </div>
                <Text size="xSmall" className="text-text-secondary">
                  Nhan thong tin uu dai doc quyen
                </Text>
              </div>
              <Button
                variant="primary"
                size="small"
                className="shrink-0 rounded-full px-4"
                loading={followOA.isPending}
                onClick={() => followOA.mutate(merchantOA.oa.id)}
              >
                Quan tam
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="pt-16 px-5 pb-8">
        {/* Store Info */}
        <div className="text-center mb-8" ref={ref}>
          <Text className="text-2xl font-bold text-text mb-2">
            {merchant.name}
          </Text>
          {merchantOA?.followed && (
            <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm">
              <Icon icon="zi-check" size={14} />
              <span>Da quan tam OA</span>
            </div>
          )}
        </div>

        {/* Description Card */}
        {merchant.description && (
          <div className="card-modern p-5 mb-5">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-primary">
                  <path d="M12 11V16M12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12C21 16.9706 16.9706 21 12 21ZM12.0498 8V8.1L11.9502 8.1002V8H12.0498Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <Text className="font-semibold text-text">Gioi thieu</Text>
            </div>
            <Text className="text-text-secondary leading-relaxed whitespace-pre-wrap">
              {merchant.description}
            </Text>
          </div>
        )}

        {/* Location Card */}
        <div className="card-modern p-5">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center">
              <IconLocationSolid size={18} className="text-accent" />
            </div>
            <Text className="font-semibold text-text">
              {merchant.branches ? 'He thong chi nhanh' : 'Dia chi'}
            </Text>
          </div>
          
          {merchant.branches ? (
            <div className="space-y-4">
              {merchant.branches.map((branch, index) => (
                <div key={branch.id}>
                  {index > 0 && <div className="h-px bg-divider my-4" />}
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                      <Text size="xSmall" className="font-semibold text-primary">{index + 1}</Text>
                    </div>
                    <div>
                      <Text className="font-medium text-text mb-1">{branch.name}</Text>
                      <Text size="small" className="text-text-secondary">{branch.address}</Text>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex items-start gap-3">
              <IconLocationSolid size={20} className="shrink-0 text-text-secondary mt-0.5" />
              <Text className="text-text-secondary">{merchant.address}</Text>
            </div>
          )}
          
          {/* Map Button */}
          <button className="mt-4 w-full py-3 rounded-xl border-2 border-dashed border-border text-text-secondary text-sm font-medium hover:border-primary/30 hover:text-primary transition-colors">
            Xem ban do
          </button>
        </div>

        {/* Contact Section */}
        {merchantOA?.oa.phone && (
          <div className="card-modern p-5 mt-5">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-secondary/20 flex items-center justify-center">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-secondary">
                  <path d="M3 5C3 3.89543 3.89543 3 5 3H8.27924C8.70967 3 9.09181 3.27543 9.22792 3.68377L10.7257 8.17721C10.8831 8.64932 10.6694 9.16531 10.2243 9.38787L7.96701 10.5165C9.06925 12.9612 11.0388 14.9308 13.4835 16.033L14.6121 13.7757C14.8347 13.3306 15.3507 13.1169 15.8228 13.2743L20.3162 14.7721C20.7246 14.9082 21 15.2903 21 15.7208V19C21 20.1046 20.1046 21 19 21H18C9.71573 21 3 14.2843 3 6V5Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <Text className="font-semibold text-text">Lien he</Text>
            </div>
            <a 
              href={`tel:${merchantOA.oa.phone}`}
              className="flex items-center justify-between p-3 rounded-xl bg-surface-elevated"
            >
              <Text className="text-text">{merchantOA.oa.phone}</Text>
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <path d="M3 5C3 3.89543 3.89543 3 5 3H8.27924C8.70967 3 9.09181 3.27543 9.22792 3.68377L10.7257 8.17721C10.8831 8.64932 10.6694 9.16531 10.2243 9.38787L7.96701 10.5165C9.06925 12.9612 11.0388 14.9308 13.4835 16.033L14.6121 13.7757C14.8347 13.3306 15.3507 13.1169 15.8228 13.2743L20.3162 14.7721C20.7246 14.9082 21 15.2903 21 15.7208V19C21 20.1046 20.1046 21 19 21H18C9.71573 21 3 14.2843 3 6V5Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </a>
          </div>
        )}
      </div>
    </div>
  )
}