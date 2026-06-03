import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import api from '../config/api'

const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isLoading: false,
      error: null,

      login: async (email, password) => {
        set({ isLoading: true, error: null })
        try {
          const response = await api.post('/auth/login', { email, password })
          const { user, token } = response.data.data
          set({ user, token })
          localStorage.setItem('token', token)
          return { success: true, user }
        } catch (error) {
          const errorMsg = error.response?.data?.message || 'Login failed'
          set({ error: errorMsg })
          return { success: false, error: errorMsg }
        } finally {
          set({ isLoading: false })
        }
      },

      register: async (userData) => {
        set({ isLoading: true, error: null })
        try {
          const response = await api.post('/auth/register', userData)
          const { user, token } = response.data.data
          set({ user, token })
          localStorage.setItem('token', token)
          return { success: true, user }
        } catch (error) {
          const errorMsg = error.response?.data?.message || 'Registration failed'
          set({ error: errorMsg })
          return { success: false, error: errorMsg }
        } finally {
          set({ isLoading: false })
        }
      },

      logout: () => {
        set({ user: null, token: null })
        localStorage.removeItem('token')
      },

      checkAuth: async () => {
        const token = localStorage.getItem('token')
        if (!token) {
          set({ user: null, token: null })
          return
        }

        try {
          const response = await api.get('/auth/me')
          set({ user: response.data.data, token })
        } catch (error) {
          localStorage.removeItem('token')
          set({ user: null, token: null })
        }
      }
    }),
    {
      name: 'auth-store'
    }
  )
)

export default useAuthStore
