import { create } from "zustand";
import { persist } from "zustand/middleware";
import { User } from "@/types/auth";
import { getStoredToken } from "@/utils/auth";

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (token: string, user: User) => void;
  logout: () => void;
  setUser: (user: User) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => {
      const token = getStoredToken();

      return {
        user: null,
        token: token,
        isAuthenticated: !!token,
        login: (token: string, user: User) => {
          localStorage.setItem("token", token);
          set({ token, user, isAuthenticated: true });
        },
        logout: () => {
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          set({ token: null, user: null, isAuthenticated: false });
        },
        setUser: (user: User) => {
          set({ user });
        },
      };
    },
    {
      name: "auth-storage",
      partialize: (state) => ({ user: state.user }),
    }
  )
);
