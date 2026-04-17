// src/modules/admin/use-admin-auth.ts
import { useQuery } from '@tanstack/react-query'
import { request } from '@/utils/request'

type UserInfo = {
  id: string
  name: string
  role: 'customer' | 'admin'
}

export function useAdminAuth() {
  return useQuery({
    queryKey: ['auth/me'],
    queryFn: () => request<UserInfo>('/auth/me'),
    staleTime: 5 * 60 * 1000,  // Cache 5 phút
  })
}

export function useIsAdmin() {
  const { data } = useAdminAuth()
  return data?.role === 'admin'
}