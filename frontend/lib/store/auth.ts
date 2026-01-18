import { create } from "zustand"

interface User {
  id: string
  email: string
  name: string
}

interface AuthState {
  token: string | null
  role: "student" | "company" | "admin" | null
  user: User | null
  setAuth: (token: string, role: "student" | "company" | "admin", user: User) => void
  logout: () => void
}

export const useAuthStore = create<AuthState>((set) => ({
  token: typeof window !== "undefined" ? localStorage.getItem("auth_token") : null,
  role: typeof window !== "undefined" ? (localStorage.getItem("auth_role") as any) : null,
  user: typeof window !== "undefined" ? JSON.parse(localStorage.getItem("auth_user") || "null") : null,

  setAuth: (token, role, user) => {
    localStorage.setItem("auth_token", token)
    localStorage.setItem("auth_role", role)
    localStorage.setItem("auth_user", JSON.stringify(user))
    set({ token, role, user })
  },

  logout: () => {
    localStorage.removeItem("auth_token")
    localStorage.removeItem("auth_role")
    localStorage.removeItem("auth_user")
    set({ token: null, role: null, user: null })
  },
}))
