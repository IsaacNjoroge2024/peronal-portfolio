import type { Project, Skill, Experience, ContactMessage, APIResponse } from '@/types'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api'

class APIClient {
    private async request<T>(endpoint: string, options?: RequestInit): Promise<T> {
        const url = `${API_BASE_URL}${endpoint}`

        const response = await fetch(url, {
            headers: {
                'Content-Type': 'application/json',
                ...options?.headers,
            },
            ...options,
        })

        if (!response.ok) {
            throw new Error(`API request failed: ${response.statusText}`)
        }

        return response.json()
    }

    async getProjects() {
        return this.request<Project[]>('/projects')
    }

    async getFeaturedProjects() {
        return this.request<Project[]>('/projects/featured')
    }

    async getSkills() {
        return this.request<Skill[]>('/skills')
    }

    async getExperience() {
        return this.request<Experience[]>('/experience')
    }

    async submitContact(data: ContactMessage) {
        return this.request<{ message: string }>('/contact', {
            method: 'POST',
            body: JSON.stringify(data),
        })
    }

    async checkHealth() {
        return this.request<{ status: string; timestamp: string }>('/health')
    }
}

export const apiClient = new APIClient()