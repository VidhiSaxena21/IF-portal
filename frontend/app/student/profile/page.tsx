"use client"

import type React from "react"

import { useState } from "react"
import { useAuthStore } from "@/lib/store/auth"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { FileUp, File } from "lucide-react"

export default function StudentProfilePage() {
  const user = useAuthStore((state) => state.user)
  const [resume, setResume] = useState<File | null>(null)
  const [name, setName] = useState(user?.name || "")

  const handleResumeUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setResume(e.target.files[0])
    }
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Student Profile</h1>
        <p className="text-muted-foreground">Manage your profile and resume</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Info */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Personal Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium">Full Name</label>
              <Input value={name} onChange={(e) => setName(e.target.value)} className="mt-1" />
            </div>

            <div>
              <label className="text-sm font-medium">Email</label>
              <Input value={user?.email} disabled className="mt-1" />
            </div>

            <div>
              <label className="text-sm font-medium">University</label>
              <Input placeholder="Your University" className="mt-1" />
            </div>

            <div>
              <label className="text-sm font-medium">Major</label>
              <Input placeholder="Computer Science" className="mt-1" />
            </div>

            <div>
              <label className="text-sm font-medium">Graduation Year</label>
              <Input type="number" placeholder="2024" className="mt-1" />
            </div>

            <Button className="w-full">Save Changes</Button>
          </CardContent>
        </Card>

        {/* Resume */}
        <Card>
          <CardHeader>
            <CardTitle>Resume</CardTitle>
            <CardDescription>Upload your resume (PDF)</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:bg-muted/50 transition-colors">
              <input type="file" accept=".pdf" onChange={handleResumeUpload} className="hidden" id="resume-upload" />
              <label htmlFor="resume-upload" className="cursor-pointer">
                <FileUp className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                <p className="text-sm font-medium">Click to upload</p>
                <p className="text-xs text-muted-foreground">PDF, max 10MB</p>
              </label>
            </div>

            {resume && (
              <div className="bg-muted p-3 rounded-lg flex items-center gap-2">
                <File className="h-4 w-4" />
                <div className="flex-1">
                  <p className="text-sm font-medium">{resume.name}</p>
                  <p className="text-xs text-muted-foreground">{(resume.size / 1024 / 1024).toFixed(2)} MB</p>
                </div>
              </div>
            )}

            <Button className="w-full" variant={resume ? "default" : "outline"}>
              {resume ? "Update Resume" : "Upload Resume"}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
