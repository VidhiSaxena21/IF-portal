// Mock data for companies
const mockCompanies = {
  "1": {
    id: "1",
    name: "TechCorp",
    email: "hr@techcorp.com",
    website: "https://techcorp.example.com",
    location: "San Francisco, CA",
    about: "Leading software solutions provider",
    roles: [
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
    ],
    applicants: [
      {
        id: 1,
        name: "Alice Johnson",
        email: "alice@example.com",
        position: "Frontend Developer Intern",
        status: "pending",
        university: "MIT",
      },
      {
        id: 2,
        name: "Bob Smith",
        email: "bob@example.com",
        position: "Backend Developer Intern",
        status: "shortlisted",
        university: "Stanford",
      },
    ],
  },
}

export const companyApi = {
  async getProfile(companyId: string) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(mockCompanies[companyId as keyof typeof mockCompanies] || {})
      }, 300)
    })
  },

  async getRoles(companyId: string) {
    const company = mockCompanies[companyId as keyof typeof mockCompanies]
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(company?.roles || [])
      }, 300)
    })
  },

  async createRole(companyId: string, roleData: any) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ success: true, role: { id: Date.now(), ...roleData } })
      }, 500)
    })
  },

  async updateRole(companyId: string, roleId: string, roleData: any) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ success: true, role: { id: roleId, ...roleData } })
      }, 500)
    })
  },

  async deleteRole(companyId: string, roleId: string) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ success: true })
      }, 300)
    })
  },

  async getApplicants(companyId: string) {
    const company = mockCompanies[companyId as keyof typeof mockCompanies]
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(company?.applicants || [])
      }, 300)
    })
  },

  async updateApplicantStatus(companyId: string, applicantId: string, status: string) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ success: true, status })
      }, 300)
    })
  },

  async updateProfile(companyId: string, data: any) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ success: true, company: { ...mockCompanies[companyId as keyof typeof mockCompanies], ...data } })
      }, 500)
    })
  },
}
