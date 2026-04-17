import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { request } from '@/utils/request'

type UserInfo = {
  id: string
  name: string
  role: 'customer' | 'admin'
  avatar?: string
  email?: string
}

type LoginCredentials = {
  username: string
  password: string
}

type AuthState = {
  isLoggedIn: boolean
  user: UserInfo | null
  token: string | null
  setAuth: (user: UserInfo, token: string) => void
  logout: () => void
}

// Zustand store for auth state
export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      isLoggedIn: false,
      user: null,
      token: null,
      setAuth: (user, token) => set({ isLoggedIn: true, user, token }),
      logout: () => set({ isLoggedIn: false, user: null, token: null }),
    }),
    {
      name: 'admin-auth-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
)

export function useAdminAuth() {
  const { isLoggedIn, user, token } = useAuthStore()
  
  return useQuery({
    queryKey: ['auth/me'],
    queryFn: async () => {
      if (!token) return null
      try {
        const data = await request<UserInfo>('/auth/me', {
          headers: { Authorization: `Bearer ${token}` }
        })
        return data
      } catch {
        useAuthStore.getState().logout()
        return null
      }
    },
    enabled: isLoggedIn && !!token,
    staleTime: 5 * 60 * 1000,
    initialData: user,
  })
}

export function useAdminLogin() {
  const queryClient = useQueryClient()
  const { setAuth } = useAuthStore()

  return useMutation({
    mutationFn: async (credentials: LoginCredentials) => {
      // Mock login - replace with actual API call
      // For demo purposes, accept admin/admin123
      if (credentials.username === 'admin' && credentials.password === 'admin123') {
        return {
          user: {
            id: '1',
            name: 'Admin',
            role: 'admin' as const,
            email: 'admin@coffeeshop.com',
            avatar: '/static/images/sample/avatar.png'
          },
          token: 'mock-jwt-token-' + Date.now()
        }
      }
      throw new Error('Sai tên đăng nhập hoặc mật khẩu')
    },
    onSuccess: (data) => {
      setAuth(data.user, data.token)
      queryClient.invalidateQueries({ queryKey: ['auth/me'] })
    },
  })
}

export function useAdminLogout() {
  const queryClient = useQueryClient()
  const { logout } = useAuthStore()

  return useMutation({
    mutationFn: async () => {
      // Clear auth state
      logout()
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['auth/me'] })
      queryClient.clear()
    },
  })
}

export function useIsAdmin() {
  const { user, isLoggedIn } = useAuthStore()
  return isLoggedIn && user?.role === 'admin'
}

export function useIsLoggedIn() {
  const { isLoggedIn } = useAuthStore()
  return isLoggedIn
}