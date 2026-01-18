"use client"

import { useParams } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MapPin, Users, Upload, FileText, X, CheckCircle } from "lucide-react"
import { useState, useCallback } from 'react'
import { useDropzone } from 'react-dropzone'

// Mock data - replace with actual data fetching
const company = {
  id: 1,
  name: "TechCorp",
  location: "San Francisco, CA",
  description: "Leading software solutions provider with a focus on innovative technologies and cutting-edge development. We're looking for passionate interns to join our team.",
  image: "/generic-company-logo.png",
  hiring: true,
  roles: [
    { id: 1, title: "Frontend Developer Intern", type: "Full-time", location: "Remote" },
    { id: 2, title: "Backend Developer Intern", type: "Part-time", location: "On-site" },
  ],
  about: "TechCorp is a leading technology company that specializes in building scalable web applications. We value innovation, collaboration, and continuous learning.",
  website: "https://techcorp.example.com"
}

export default function CompanyDetail() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [isUploading, setIsUploading] = useState(false)
  const [uploadSuccess, setUploadSuccess] = useState(false)
  const [selectedRole, setSelectedRole] = useState<number | null>(null)

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles && acceptedFiles.length > 0) {
      setSelectedFile(acceptedFiles[0])
      setUploadSuccess(false)
    }
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'application/msword': ['.doc'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx']
    },
    maxFiles: 1
  })

  const handleUpload = async () => {
    if (!selectedFile || selectedRole === null) return
    
    setIsUploading(true)
    
    try {
      // Here you would typically upload the file to your server
      // const formData = new FormData()
      // formData.append('resume', selectedFile)
      // formData.append('companyId', company.id.toString())
      // formData.append('roleId', selectedRole.toString())
      // await fetch('/api/upload-resume', { method: 'POST', body: formData })
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500))
      setUploadSuccess(true)
      setSelectedFile(null)
    } catch (error) {
      console.error('Upload failed:', error)
    } finally {
      setIsUploading(false)
    }
  }

  const removeFile = () => {
    setSelectedFile(null)
    setUploadSuccess(false)
  }

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="flex flex-col md:flex-row gap-8 mb-8">
        {/* Company Info */}
        <div className="md:w-2/3">
          <div className="flex items-start gap-4 mb-6">
            <div className="w-20 h-20 bg-gray-100 rounded-lg flex items-center justify-center">
              {/* <img src={company.image} alt={company.name} className="w-12 h-12 object-contain" /> */}
              <div className="text-2xl font-bold text-gray-400">{company.name.charAt(0)}</div>
            </div>
            <div>
              <h1 className="text-3xl font-bold">{company.name}</h1>
              <div className="flex items-center text-muted-foreground mt-1">
                <MapPin className="h-4 w-4 mr-1" />
                {company.location}
              </div>
              {company.hiring && (
                <Badge className="mt-2 bg-green-100 text-green-800 hover:bg-green-100">
                  We're Hiring!
                </Badge>
              )}
            </div>
          </div>

          <Card className="mb-6">
            <CardHeader>
              <CardTitle>About {company.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-foreground">{company.about}</p>
              {company.website && (
                <div className="mt-4">
                  <a 
                    href={company.website} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:underline"
                  >
                    Visit Website
                  </a>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Open Internship Roles</CardTitle>
              <CardDescription>Select a role to apply</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {company.roles.map((role) => (
                <div 
                  key={role.id}
                  className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                    selectedRole === role.id ? 'border-blue-500 bg-blue-50' : 'hover:bg-muted/50'
                  }`}
                  onClick={() => setSelectedRole(role.id)}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-medium">{role.title}</h3>
                      <div className="flex gap-2 mt-1">
                        <Badge variant="outline" className="text-xs">{role.type}</Badge>
                        <Badge variant="outline" className="text-xs">{role.location}</Badge>
                      </div>
                    </div>
                    {selectedRole === role.id && (
                      <CheckCircle className="h-5 w-5 text-blue-500" />
                    )}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Resume Upload Section */}
        <div className="md:w-1/3">
          <Card className="sticky top-6">
            <CardHeader>
              <CardTitle>Apply Now</CardTitle>
              <CardDescription>
                {selectedRole 
                  ? `Selected: ${company.roles.find(r => r.id === selectedRole)?.title}`
                  : "Select a role to apply"}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {!selectedRole ? (
                <div className="text-center p-6 border-2 border-dashed rounded-lg text-muted-foreground">
                  <Users className="h-10 w-10 mx-auto mb-2 opacity-50" />
                  <p>Please select a role to apply</p>
                </div>
              ) : uploadSuccess ? (
                <div className="text-center p-6 border-2 border-green-200 bg-green-50 rounded-lg">
                  <CheckCircle className="h-10 w-10 mx-auto mb-2 text-green-500" />
                  <p className="font-medium text-green-800">Application Submitted!</p>
                  <p className="text-sm text-green-600 mt-1">We'll review your application and get back to you soon.</p>
                  <Button 
                    variant="outline" 
                    className="mt-4"
                    onClick={() => setUploadSuccess(false)}
                  >
                    Apply to Another Role
                  </Button>
                </div>
              ) : (
                <div 
                  {...getRootProps()} 
                  className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors ${
                    isDragActive ? 'border-blue-500 bg-blue-50' : 'border-gray-300 hover:border-blue-400'
                  }`}
                >
                  <input {...getInputProps()} />
                  {selectedFile ? (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-3 bg-muted rounded">
                        <div className="flex items-center">
                          <FileText className="h-5 w-5 mr-2 text-muted-foreground" />
                          <span className="text-sm font-medium truncate max-w-[200px]">
                            {selectedFile.name}
                          </span>
                        </div>
                        <button 
                          type="button" 
                          onClick={(e) => {
                            e.stopPropagation()
                            removeFile()
                          }}
                          className="text-muted-foreground hover:text-foreground"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                      <Button 
                        onClick={(e) => {
                          e.stopPropagation()
                          handleUpload()
                        }}
                        disabled={isUploading}
                        className="w-full"
                      >
                        {isUploading ? 'Uploading...' : 'Submit Application'}
                      </Button>
                    </div>
                  ) : (
                    <div>
                      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-blue-50">
                        <Upload className="h-5 w-5 text-blue-600" />
                      </div>
                      <div className="mt-4 flex text-sm leading-6 text-muted-foreground">
                        <span className="relative cursor-pointer rounded-md font-semibold text-blue-600 focus-within:outline-none">
                          Upload a file
                        </span>
                        <p className="pl-1">or drag and drop</p>
                      </div>
                      <p className="text-xs leading-5 text-muted-foreground mt-1">
                        PDF, DOC, DOCX up to 5MB
                      </p>
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
