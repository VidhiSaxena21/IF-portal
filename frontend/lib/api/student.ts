// Mock data for students
const mockStudents = {
  "1": {
    id: "1",
    name: "John Doe",
    email: "student@example.com",
    university: "MIT",
    major: "Computer Science",
    graduationYear: 2024,
    applications: [
      {
        id: 1,
        company: "TechCorp",
        position: "Frontend Developer Intern",
        status: "pending",
        appliedDate: "2024-01-15",
      },
      {
        id: 2,
        company: "InnovateLabs",
        position: "ML Engineer Intern",
        status: "accepted",
        appliedDate: "2024-01-10",
      },
    ],
  },
}

export const studentApi = {
  async getProfile(userId: string) {
    // Simulate API call
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(mockStudents[userId as keyof typeof mockStudents] || {})
      }, 300)
    })
  },

  async getApplications(userId: string) {
    const student = mockStudents[userId as keyof typeof mockStudents]
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(student?.applications || [])
      }, 300)
    })
  },

  async applyForRole(userId: string, roleId: string) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ success: true, message: "Application submitted successfully" })
      }, 500)
    })
  },

  async uploadResume(userId: string, file: File) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ success: true, filename: file.name })
      }, 800)
    })
  },

  async updateProfile(userId: string, data: any) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ success: true, user: { ...mockStudents[userId as keyof typeof mockStudents], ...data } })
      }, 500)
    })
  },
}
