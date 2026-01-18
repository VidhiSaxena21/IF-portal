"use client"

import type React from "react"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuthStore } from "@/lib/store/auth"
import { CompanyNav } from "@/components/layout/company-nav"

export default function CompanyLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const router = useRouter()
  const { token, role } = useAuthStore()

  useEffect(() => {
    if (!token || role !== "company") {
      router.push("/login")
    }
  }, [token, role, router])

  if (!token || role !== "company") return null

  return (
    <div className="flex h-screen bg-background">
      <CompanyNav />
      <main className="flex-1 overflow-y-auto">{children}</main>
    </div>
  )
}
