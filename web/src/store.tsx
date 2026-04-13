import { create } from 'zustand'
import { authService } from "./service/auth"

interface User {
  username: string | null
  alias: string | null
}

interface Token {
  access_token: string | null
  refresh_token: string | null
}

interface appState {
  isLoginOpen: boolean
  isSignupOpen: boolean
  user: User | null
  token: Token | null
  error: string | null
  project: string | null
  openLogin: () => void
  closeLogin: () => void
  openSignup: () => void
  closeSignup: () => void
  setUser: (user: any) => void
  setToken: (token: any) => void
  register: (data: any) => any
  login: (data: any) => any
  setProject: (project: any) => void
}

export const useAppStore = create<appState>((set) => ({
  isLoginOpen: false,
  isSignupOpen: false,
  user: null,
  token: null,
  error: null,
  project: null,
  // When opening one, ensure the other is closed
  openLogin: () => set({ isLoginOpen: true, isSignupOpen: false }),
  openSignup: () => set({ isSignupOpen: true, isLoginOpen: false }),
  closeLogin: () => set({ isLoginOpen: false, error: null }),
  closeSignup: () => set({ isSignupOpen: false, error: null }),
  setUser: (user) => set({ user, isLoginOpen: false, isSignupOpen: false, error:null}),
  setToken: (token) => set({ token }),
  setProject: (project) => set({ project }),
  register: async (data: any) => {
    set({ error: null });
    try {
      const { username, alias } = await authService.signup(data);
      set({ user: { username, alias }, isSignupOpen: false });
      return { success: true };
    } catch (err: any) {
      set({ error: err.message });
      return { success: false, error: err.message };
    }
  },
  login: async (data: any) => {
    set({ error: null });
    try {
      const { access_token, refresh_token } = await authService.login(data);
      if (access_token) {
        set({ token: { access_token, refresh_token }, isLoginOpen: false });
        return { success: true };
      }
      set({ error: "Username or password doesn't match !" });
      return { success: false };
    } catch (err: any) {
      set({ error: err.message });
      set({ token: null })
      return { success: false, error: err.message };
    }
  },
}));
