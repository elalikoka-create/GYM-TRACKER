import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import api from '../api/axios';

const useAuthStore = create((set, get) => ({
  user: null,
  token: null,
  isAuthenticated: false,
  isLoading: true,

  // Initialize auth state from AsyncStorage
  initialize: async () => {
    try {
      const token = await AsyncStorage.getItem('token');
      if (token) {
        set({ token, isLoading: true });
        try {
          const res = await api.get('/me');
          set({ user: res.data, isAuthenticated: true, isLoading: false });
        } catch (e) {
          await AsyncStorage.removeItem('token');
          set({ user: null, token: null, isAuthenticated: false, isLoading: false });
        }
      } else {
        set({ isLoading: false });
      }
    } catch (e) {
      set({ isLoading: false });
    }
  },

  login: async (email, password) => {
    const res = await api.post('/auth/login', { email, password });
    await AsyncStorage.setItem('token', res.data.token);
    set({
      user: res.data.user,
      token: res.data.token,
      isAuthenticated: true,
    });
    return res.data.user;
  },

  logout: async () => {
    try {
      await api.post('/logout');
    } catch (e) {
      // Ignore logout API errors
    }
    await AsyncStorage.removeItem('token');
    set({ user: null, token: null, isAuthenticated: false });
  },

  setUser: (user) => set({ user, isAuthenticated: true }),
}));

export default useAuthStore;
