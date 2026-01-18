"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Search } from "lucide-react"

const applicants = [
  {
    id: 1,
    name: "Alice Johnson",
    email: "alice@example.com",
    position: "Frontend Developer Intern",
    status: "pending",
    appliedDate: "2024-01-15",
    university: "MIT",
  },
  {
    id: 2,
    name: "Bob Smith",
    email: "bob@example.com",
    position: "Backend Developer Intern",
    status: "shortlisted",
    appliedDate: "2024-01-10",
    university: "Stanford",
  },
  {
    id: 3,
    name: "Carol Davis",
    email: "carol@example.com",
    position: "Frontend Developer Intern",
    status: "rejected",
    appliedDate: "2024-01-12",
    university: "UC Berkeley",
  },
  {
    id: 4,
    name: "David Lee",
    email: "david@example.com",
    position: "Data Analyst Intern",
    status: "pending",
    appliedDate: "2024-01-20",
    university: "Caltech",
  },
  {
    id: 5,
    name: "Emma Wilson",
    email: "emma@example.com",
    position: "Backend Developer Intern",
    status: "pending",
    appliedDate: "2024-01-18",
    university: "CMU",
  },
]

const statusConfig: Record<string, string> = {
  pending: "bg-amber-50 dark:bg-amber-950 text-amber-600",
  shortlisted: "bg-green-50 dark:bg-green-950 text-green-600",
  rejected: "bg-red-50 dark:bg-red-950 text-red-600",
}

export default function ApplicantsPage() {
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")

  const filtered = applicants.filter((a) => {
    const matchesSearch =
      a.name.toLowerCase().includes(search.toLowerCase()) ||
      a.email.toLowerCase().includes(search.toLowerCase()) ||
      a.position.toLowerCase().includes(search.toLowerCase())

    const matchesStatus = statusFilter === "all" || a.status === statusFilter

    return matchesSearch && matchesStatus
  })

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Applications</h1>
        <p className="text-muted-foreground">Review and manage student applicants</p>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search by name, email, or position..."
            className="pl-10"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-full md:w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="shortlisted">Shortlisted</SelectItem>
            <SelectItem value="rejected">Rejected</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Table */}
      <Card>
        <CardHeader>
          <CardTitle>Applicants List</CardTitle>
          <CardDescription>{filtered.length} applicants matching filters</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Position</TableHead>
                  <TableHead>University</TableHead>
                  <TableHead>Applied Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((applicant) => (
                  <TableRow key={applicant.id}>
                    <TableCell>
                      <div>
                        <p className="font-medium">{applicant.name}</p>
                        <p className="text-sm text-muted-foreground">{applicant.email}</p>
                      </div>
                    </TableCell>
                    <TableCell className="text-sm">{applicant.position}</TableCell>
                    <TableCell className="text-sm">{applicant.university}</TableCell>
                    <TableCell className="text-sm">{applicant.appliedDate}</TableCell>
                    <TableCell>
                      <Badge className={statusConfig[applicant.status]} variant="secondary">
                        {applicant.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="space-x-2">
                      {applicant.status === "pending" && (
                        <>
                          <Button size="sm" variant="outline">
                            Shortlist
                          </Button>
                          <Button size="sm" variant="outline">
                            Reject
                          </Button>
                        </>
                      )}
                      <Button size="sm" variant="ghost">
                        View Resume
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
