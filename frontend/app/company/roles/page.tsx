"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Plus, Trash2, Edit } from "lucide-react"

const roles = [
  {
    id: 1,
    title: "Frontend Developer Intern",
    description: "React/Next.js focused role",
    applicants: 15,
    status: "active",
  },
  {
    id: 2,
    title: "Backend Developer Intern",
    description: "Node.js/Python backend development",
    applicants: 12,
    status: "active",
  },
  {
    id: 3,
    title: "Data Analyst Intern",
    description: "SQL and data visualization",
    applicants: 10,
    status: "active",
  },
]

export default function RolesPage() {
  const [newRole, setNewRole] = useState("")

  return (
    <div className="p-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Internship Roles</h1>
          <p className="text-muted-foreground">Create and manage your open positions</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add New Role
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New Internship Role</DialogTitle>
              <DialogDescription>Add a new position to your internship program</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium">Job Title</label>
                <Input placeholder="e.g., Frontend Developer Intern" className="mt-1" />
              </div>
              <div>
                <label className="text-sm font-medium">Description</label>
                <textarea
                  className="w-full mt-1 p-2 border rounded-md min-h-24"
                  placeholder="Describe the role and responsibilities..."
                />
              </div>
              <div>
                <label className="text-sm font-medium">Requirements</label>
                <textarea
                  className="w-full mt-1 p-2 border rounded-md min-h-20"
                  placeholder="List key requirements..."
                />
              </div>
              <Button className="w-full">Create Role</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="space-y-4">
        {roles.map((role) => (
          <Card key={role.id} className="hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="flex-1">
                  <h3 className="font-semibold text-lg">{role.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{role.description}</p>
                  <div className="mt-3">
                    <Badge>{role.applicants} Applications</Badge>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button size="sm" variant="outline">
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button size="sm" variant="outline">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
