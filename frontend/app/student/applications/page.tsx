"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, Clock } from "lucide-react"

const applications = [
  {
    id: 1,
    company: "TechCorp",
    position: "Frontend Developer Intern",
    status: "pending",
    appliedDate: "2024-01-15",
    dueDate: "2024-02-15",
  },
  {
    id: 2,
    company: "InnovateLabs",
    position: "ML Engineer Intern",
    status: "accepted",
    appliedDate: "2024-01-10",
    dueDate: "2024-02-10",
  },
  {
    id: 3,
    company: "DesignStudio",
    position: "UX Designer Intern",
    status: "pending",
    appliedDate: "2024-01-20",
    dueDate: "2024-02-20",
  },
  {
    id: 4,
    company: "DataFlow",
    position: "Data Analyst Intern",
    status: "rejected",
    appliedDate: "2024-01-05",
    dueDate: "2024-02-05",
  },
  {
    id: 5,
    company: "TechCorp",
    position: "Backend Developer Intern",
    status: "pending",
    appliedDate: "2024-01-18",
    dueDate: "2024-02-18",
  },
]

const statusConfig: Record<string, { color: string; bg: string }> = {
  pending: { color: "text-amber-600", bg: "bg-amber-50 dark:bg-amber-950" },
  accepted: { color: "text-green-600", bg: "bg-green-50 dark:bg-green-950" },
  rejected: { color: "text-red-600", bg: "bg-red-50 dark:bg-red-950" },
}

export default function ApplicationsPage() {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">My Applications</h1>
        <p className="text-muted-foreground">Track all your internship applications</p>
      </div>

      <div className="space-y-4">
        {applications.map((app) => (
          <Card key={app.id} className="hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="flex-1">
                  <h3 className="font-semibold text-lg">{app.company}</h3>
                  <p className="text-sm text-muted-foreground">{app.position}</p>

                  <div className="flex flex-wrap gap-4 mt-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      Applied: {app.appliedDate}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      Due: {app.dueDate}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Badge className={`capitalize ${statusConfig[app.status]?.color}`} variant="secondary">
                    {app.status}
                  </Badge>
                  {app.status === "pending" && (
                    <Button size="sm" variant="outline">
                      Withdraw
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
