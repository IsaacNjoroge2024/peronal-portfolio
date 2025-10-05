'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ExternalLink, Github, Clock, CheckCircle, Settings } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver'

const projects = [
    {
        id: 'task-manager',
        title: 'Task Flow Manager',
        description: 'A comprehensive task management application with real-time collaboration features.',
        longDescription: 'Built with React and Spring Boot, featuring user authentication, real-time updates, and responsive design. Includes project organization, task prioritization, and team collaboration tools.',
        image: '/images/projects/task-manager-preview.jpg',
        technologies: ['React', 'Spring Boot', 'PostgreSQL', 'WebSocket', 'JWT', 'Tailwind CSS'],
        status: 'completed' as const,
        featured: true,
        liveUrl: 'https://taskflow-demo.isaacnjoroge.dev',
        githubUrl: 'https://github.com/isaacnjoroge/task-manager',
        challenges: [
            'Implementing real-time collaboration features',
            'Optimizing database queries for large datasets',
            'Creating intuitive drag-and-drop interfaces'
        ],
        features: [
            'Real-time task updates across multiple users',
            'Drag-and-drop task organization',
            'Advanced filtering and search capabilities',
            'Team collaboration and permissions',
            'Mobile-responsive design'
        ]
    },
    {
        id: 'ai-cms',
        title: 'AI-Powered CMS',
        description: 'Next-generation content management system with AI-driven content creation and optimization.',
        longDescription: 'Currently in development - An innovative CMS that leverages OpenAI and Claude APIs for intelligent content generation, editing suggestions, and SEO optimization.',
        image: '/images/projects/construction-icon.svg',
        technologies: ['Python', 'FastAPI', 'Next.js', 'TypeScript', 'OpenAI API', 'Claude API'],
        status: 'coming-soon' as const,
        featured: true,
        challenges: [
            'Integrating multiple AI providers seamlessly',
            'Creating intuitive content editing interfaces',
            'Ensuring content quality and consistency'
        ],
        features: [
            'AI-powered content generation',
            'Smart SEO optimization suggestions',
            'Multi-language content support',
            'Real-time collaboration tools',
            'Advanced analytics dashboard'
        ]
    }
]

export function Projects() {
    const { elementRef, hasBeenVisible } = useIntersectionObserver<HTMLDivElement>()
    const [selectedProject, setSelectedProject] = useState<string | null>(null)

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'completed':
                return <CheckCircle className="w-4 h-4 text-accent" />
            case 'in-progress':
                return <Clock className="w-4 h-4 text-warning" />
            case 'coming-soon':
                return <Settings className="w-4 h-4 text-secondary animate-construction" />
            default:
                return null
        }
    }

    const getStatusText = (status: string) => {
        switch (status) {
            case 'completed':
                return 'Completed'
            case 'in-progress':
                return 'In Progress'
            case 'coming-soon':
                return 'Coming Soon'
            default:
                return ''
        }
    }

    return (
        <section id="projects" className="py-20">
            <div className="container">
                <div ref={elementRef}>
                    <h2 className={`text-3xl md:text-4xl font-bold text-center text-text-primary mb-4 ${
                        hasBeenVisible ? 'animate-slide-in-up' : 'opacity-0'
                    }`}>
                        My Projects
                    </h2>

                    <p className={`text-text-secondary text-center max-w-2xl mx-auto mb-12 ${
                        hasBeenVisible ? 'animate-slide-in-up animation-delay-200' : 'opacity-0'
                    }`}>
                        Here are some of the projects I've been working on. Each one represents a unique
                        challenge and learning opportunity in my journey as a backend engineer.
                    </p>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
                        {projects.map((project, index) => (
                            <div
                                key={project.id}
                                className={`card-hover group ${
                                    hasBeenVisible ? 'animate-slide-in-up' : 'opacity-0'
                                }`}
                                style={{ animationDelay: `${(index + 2) * 200}ms` }}
                            >
                                <div className="relative h-48 bg-gray-100 overflow-hidden">
                                    {project.status === 'coming-soon' ? (
                                        <div className="flex items-center justify-center h-full bg-gradient-to-br from-gray-100 to-gray-200">
                                            <div className="text-center">
                                                <Settings className="w-12 h-12 text-secondary mx-auto mb-3 animate-construction" />
                                                <p className="text-text-secondary font-medium">Under Construction</p>
                                            </div>
                                        </div>
                                    ) : (
                                        <Image
                                            src={project.image}
                                            alt={project.title}
                                            fill
                                            className="object-cover group-hover:scale-105 transition-transform duration-300"
                                        />
                                    )}

                                    {/* Overlay with action buttons */}
                                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-300 flex items-center justify-center">
                                        <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex space-x-3">
                                            {project.liveUrl && (
                                                <Button size="sm">
                                                    <ExternalLink className="w-4 h-4 mr-2" />
                                                    Live Demo
                                                </Button>
                                            )}
                                            {project.githubUrl && (
                                                <Button variant="outline" size="sm">
                                                    <Github className="w-4 h-4 mr-2" />
                                                    Code
                                                </Button>
                                            )}
                                            {project.status === 'coming-soon' && (
                                                <Button variant="outline" size="sm">
                                                    Learn More
                                                </Button>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                <div className="p-6">
                                    <div className="flex items-center justify-between mb-3">
                                        <h3 className="text-xl font-semibold text-text-primary">
                                            {project.title}
                                        </h3>
                                        <div className="flex items-center space-x-2">
                                            {getStatusIcon(project.status)}
                                            <span className="text-sm text-text-secondary">
                        {getStatusText(project.status)}
                      </span>
                                        </div>
                                    </div>

                                    <p className="text-text-secondary mb-4 line-clamp-2">
                                        {project.description}
                                    </p>

                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {project.technologies.slice(0, 4).map((tech) => (
                                            <span
                                                key={tech}
                                                className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium"
                                            >
                        {tech}
                      </span>
                                        ))}
                                        {project.technologies.length > 4 && (
                                            <span className="px-3 py-1 bg-gray-100 text-text-secondary rounded-full text-sm">
                        +{project.technologies.length - 4} more
                      </span>
                                        )}
                                    </div>

                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={() => setSelectedProject(project.id)}
                                        className="w-full"
                                    >
                                        View Details
                                    </Button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}