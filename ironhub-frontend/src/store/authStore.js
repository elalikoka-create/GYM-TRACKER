import { create } from 'zustand'
import api from '../api/axios'

const useAuthStore = create((set) => ({
  user: null,
  token: localStorage.getItem('token') || null,
  isAuthenticated: false,

  login: async (email, password) => {
    const res = await api.post('/auth/login', { email, password })
    localStorage.setItem('token', res.data.token)
    set({
      user: res.data.user,
      token: res.data.token,
      isAuthenticated: true
    })
    return res.data.user
  },

  logout: () => {
    localStorage.removeItem('token')
    set({ user: null, token: null, isAuthenticated: false })
    window.location.href = '/login'
  },

  setUser: (user) => set({ user, isAuthenticated: true }),
}))

export default useAuthStore