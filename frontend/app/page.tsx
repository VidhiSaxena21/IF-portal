"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuthStore } from "@/lib/store/auth"

export default function Home() {
  const router = useRouter()
  const { token } = useAuthStore()

  useEffect(() => {
    if (token) {
      const role = useAuthStore.getState().role
      if (role === "student") router.push("/student/dashboard")
      else if (role === "company") router.push("/company/dashboard")
      else if (role === "admin") router.push("/admin/dashboard")
    } else {
      router.push("/login")
    }
  }, [token, router])

  return null
}
