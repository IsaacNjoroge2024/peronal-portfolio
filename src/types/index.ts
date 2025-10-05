export interface Project {
    id: string
    title: string
    description: string
    longDescription: string
    image: string
    technologies: string[]
    status: 'completed' | 'in-progress' | 'coming-soon'
    featured: boolean
    liveUrl?: string
    githubUrl?: string
    challenges: string[]
    features: string[]
    lessons: string[]
}

export interface Skill {
    id: string
    name: string
    category: 'backend' | 'frontend' | 'tools' | 'languages'
    proficiency: number
    icon: string
    featured: boolean
}

export interface Experience {
    id: string
    company: string
    position: string
    description: string
    startDate: string
    endDate?: string
    achievements: string[]
    technologies: string[]
}

export interface ContactMessage {
    name: string
    email: string
    message: string
}

export interface APIResponse<T> {
    data: T
    message: string
    success: boolean
}