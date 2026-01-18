"use client"

import type React from "react"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuthStore } from "@/lib/store/auth"
import { StudentNav } from "@/components/layout/student-nav"

export default function StudentLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const router = useRouter()
  const { token, role } = useAuthStore()

  useEffect(() => {
    if (!token || role !== "student") {
      router.push("/login")
    }
  }, [token, role, router])

  if (!token || role !== "student") return null

  return (
    <div className="flex h-screen bg-background">
      <StudentNav />
      <main className="flex-1 overflow-y-auto">{children}</main>
    </div>
  )
}
