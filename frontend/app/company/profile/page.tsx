"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { FileUp } from "lucide-react"

export default function CompanyProfilePage() {
  const [logo, setLogo] = useState<File | null>(null)

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setLogo(e.target.files[0])
    }
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Company Profile</h1>
        <p className="text-muted-foreground">Manage your company information</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Company Info */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Company Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium">Company Name</label>
              <Input defaultValue="TechCorp" className="mt-1" />
            </div>

            <div>
              <label className="text-sm font-medium">Email</label>
              <Input type="email" defaultValue="hr@techcorp.com" className="mt-1" />
            </div>

            <div>
              <label className="text-sm font-medium">Phone</label>
              <Input defaultValue="+1 (555) 123-4567" className="mt-1" />
            </div>

            <div>
              <label className="text-sm font-medium">Website</label>
              <Input defaultValue="https://techcorp.example.com" className="mt-1" />
            </div>

            <div>
              <label className="text-sm font-medium">Location</label>
              <Input defaultValue="San Francisco, CA" className="mt-1" />
            </div>

            <div>
              <label className="text-sm font-medium">About Company</label>
              <textarea
                defaultValue="We are a leading software solutions provider..."
                className="w-full mt-1 p-2 border rounded-md min-h-24"
              />
            </div>

            <Button className="w-full">Save Changes</Button>
          </CardContent>
        </Card>

        {/* Logo */}
        <Card>
          <CardHeader>
            <CardTitle>Company Logo</CardTitle>
            <CardDescription>Upload your company logo</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:bg-muted/50 transition-colors">
              <input type="file" accept="image/*" onChange={handleLogoUpload} className="hidden" id="logo-upload" />
              <label htmlFor="logo-upload" className="cursor-pointer">
                <FileUp className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                <p className="text-sm font-medium">Click to upload</p>
                <p className="text-xs text-muted-foreground">PNG, JPG, max 5MB</p>
              </label>
            </div>

            <Button className="w-full" variant={logo ? "default" : "outline"}>
              {logo ? "Update Logo" : "Upload Logo"}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
