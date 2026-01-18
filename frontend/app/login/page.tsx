"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useAuthStore } from "@/lib/store/auth"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { AlertCircle, ChevronDown } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"

export default function LoginPage() {
  const router = useRouter()
  const setAuth = useAuthStore((state) => state.setAuth)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
 const [selectedRole, setSelectedRole] = useState<"student" | "company" | "admin" | "faculty">("student")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    try {
      // In a real app, this would call your backend
      const response = {
        token: "mock-jwt-token-" + Math.random(),
        user: {
          id: "1",
          email: email,
          name: "User",
        },
        role: selectedRole,
      }

      setAuth(response.token, response.role, response.user)

      // Redirect based on role
     if (response.role === "student") {
        router.push("/student/dashboard")
      } else if (response.role === "company") {
        router.push("/company/dashboard")
      } else if (response.role === "faculty") {
        router.push("/faculty/dashboard")
      } else if (response.role === "admin") {
        router.push("/admin/dashboard")
      }
    } catch (err) {
      setError("Login failed. Please try again.")
      console.error(err)
    } finally {
      setIsLoading(false)
    }
  }

  const roleOptions = [
    { value: "student" as const, label: "Student" },
    { value: "company" as const, label: "Company" },
    { value: "faculty" as const, label: "Faculty" },
    { value: "admin" as const, label: "Admin" },
  ]

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 to-slate-800 px-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-2xl">Internship Fair Portal</CardTitle>
          <CardDescription>Sign in to your account</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <div className="space-y-2">
              <label className="text-sm font-medium">Member Type</label>
              <div className="relative">
                <select
                  value={selectedRole}
                  onChange={(e) => setSelectedRole(e.target.value as "student" | "company" | "admin" | "faculty")}
                  disabled={isLoading}
                  className="w-full px-3 py-2 border border-input bg-background text-foreground rounded-md shadow-sm appearance-none focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed pr-8"
                >
                  {roleOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Email</label>
              <Input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={isLoading}
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Password</label>
              <Input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                disabled={isLoading}
              />
            </div>

            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? "Signing in..." : "Sign In"}
            </Button>

            <div className="text-xs text-muted-foreground mt-4 space-y-1">
              <p>Demo credentials:</p>
              <p>Student: student@example.com</p>
              <p>Company: company@example.com</p>
              <p>Admin: admin@example.com</p>
              <p>Faculty: faculty@example.com</p>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
