"use client"

import { useState } from "react"
import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, MapPin, Users, ArrowRight } from "lucide-react"

const companies = [
  {
    id: 1,
    name: "TechCorp",
    location: "San Francisco, CA",
    openRoles: 2,
    description: "Leading software solutions provider with a focus on innovative technologies and cutting-edge development.",
    image: "/generic-company-logo.png",
    hiring: true,
    roles: [
      { id: 1, title: "Frontend Developer Intern", type: "Full-time", location: "Remote" },
      { id: 2, title: "Backend Developer Intern", type: "Part-time", location: "On-site" },
    ],
    about: "TechCorp is a leading technology company that specializes in building scalable web applications. We value innovation, collaboration, and continuous learning.",
    website: "https://techcorp.example.com"
  },
  {
    id: 2,
    name: "InnovateLabs",
    location: "New York, NY",
    openRoles: 3,
    description: "Pioneering AI and machine learning solutions to solve complex business challenges.",
    image: "/generic-company-logo.png",
    hiring: true,
    roles: [
      { id: 1, title: "AI Research Intern", type: "Full-time", location: "On-site" },
      { id: 2, title: "Data Science Intern", type: "Full-time", location: "Hybrid" },
      { id: 3, title: "ML Engineer Intern", type: "Part-time", location: "Remote" },
    ],
    about: "InnovateLabs is at the forefront of artificial intelligence research and development, creating innovative solutions that transform industries.",
    website: "https://innovatelabs.example.com"
  },
  {
    id: 3,
    name: "DesignStudio",
    location: "Los Angeles, CA",
    openRoles: 2,
    description: "Creative design and branding agency specializing in digital experiences.",
    image: "/generic-company-logo.png",
    hiring: true,
    roles: [
      { id: 1, title: "UI/UX Design Intern", type: "Full-time", location: "On-site" },
      { id: 2, title: "Graphic Design Intern", type: "Part-time", location: "Remote" },
    ],
    about: "DesignStudio creates beautiful, functional, and user-centered digital experiences that help brands connect with their audiences.",
    website: "https://designstudio.example.com"
  },
  {
    id: 4,
    name: "DataFlow",
    location: "Seattle, WA",
    openRoles: 1,
    description: "Data analytics and business intelligence solutions for the modern enterprise.",
    image: "/generic-company-logo.png",
    hiring: true,
    roles: [
      { id: 1, title: "Data Analyst Intern", type: "Full-time", location: "Hybrid" },
    ],
    about: "DataFlow helps organizations turn their data into actionable insights through advanced analytics and visualization tools.",
    website: "https://dataflow.example.com"
  },
]

export default function CompaniesPage() {
  const [search, setSearch] = useState("")

  const filtered = companies.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) || c.location.toLowerCase().includes(search.toLowerCase()),
  )

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Companies</h1>
        <p className="text-muted-foreground">Browse and explore internship opportunities</p>
      </div>

      {/* Search */}
      <div className="mb-6 relative">
        <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search companies by name or location..."
          className="pl-10"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Companies Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map((company) => (
          <Card key={company.id} className="hover:shadow-lg transition-shadow h-full flex flex-col">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-xl">{company.name}</CardTitle>
                  <div className="flex items-center text-muted-foreground text-sm mt-1">
                    <MapPin className="h-3.5 w-3.5 mr-1.5 flex-shrink-0" />
                    <span>{company.location}</span>
                  </div>
                </div>
                <div className="w-12 h-12 bg-muted rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-lg font-bold text-muted-foreground">{company.name.charAt(0)}</span>
                </div>
              </div>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col">
              <div className="mb-4">
                <p className="text-sm text-foreground line-clamp-3">{company.description}</p>
              </div>
              
              <div className="mt-auto">
                <div className="flex flex-wrap gap-2 mb-4">
                  {company.roles.slice(0, 3).map((role, idx) => (
                    <Badge key={idx} variant="outline" className="text-xs">
                      {role.title.split(' ')[0]}
                    </Badge>
                  ))}
                  {company.roles.length > 3 && (
                    <Badge variant="outline" className="text-xs">
                      +{company.roles.length - 3} more
                    </Badge>
                  )}
                </div>
                
                <div className="flex items-center justify-between pt-2 border-t">
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Users className="h-3.5 w-3.5 mr-1.5" />
                    <span>{company.openRoles} {company.openRoles === 1 ? 'Role' : 'Roles'} Available</span>
                  </div>
                  <Link href={`/student/companies/${company.id}`} passHref>
                    <Button size="sm" className="gap-1.5">
                      View Details
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Button>
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
