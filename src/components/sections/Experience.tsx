'use client'

import { Calendar, MapPin, ExternalLink } from 'lucide-react'
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver'

const experiences = [
    {
        id: 'backend-engineer',
        company: 'Healthcare Technology Company',
        position: 'Backend Software Engineer',
        location: 'Nairobi, Kenya',
        startDate: '2024-01',
        endDate: null,
        description: 'Developing and maintaining scalable backend systems for healthcare insurance platforms serving multiple providers and patients.',
        achievements: [
            'Architected critical security features ensuring HIPAA compliance',
            'Built robust ETL pipelines for seamless data integration across healthcare systems',
            'Implemented Redis caching solutions improving response times by 40%',
            'Collaborated with cross-functional teams to deliver solutions serving thousands of users'
        ],
        technologies: ['Java', 'Spring Boot', 'PostgreSQL', 'Redis', 'AWS', 'REST APIs']
    }
]

function formatDate(dateString: string): string {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
}

function formatDateRange(startDate: string, endDate: string | null): string {
    const start = formatDate(startDate)
    const end = endDate ? formatDate(endDate) : 'Present'
    return `${start} - ${end}`
}

export function Experience() {
    const { elementRef, hasBeenVisible } = useIntersectionObserver<HTMLDivElement>()

    return (
        <section id="experience" className="py-20">
            <div className="container">
                <div ref={elementRef}>
                    <h2 className={`text-3xl md:text-4xl font-bold text-center text-text-primary mb-4 ${
                        hasBeenVisible ? 'animate-slide-in-up' : 'opacity-0'
                    }`}>
                        Professional Experience
                    </h2>

                    <p className={`text-text-secondary text-center max-w-2xl mx-auto mb-12 ${
                        hasBeenVisible ? 'animate-slide-in-up animation-delay-200' : 'opacity-0'
                    }`}>
                        My journey in backend engineering, building systems that make a real impact.
                    </p>

                    <div className="max-w-4xl mx-auto">
                        {experiences.map((experience, index) => (
                            <div
                                key={experience.id}
                                className={`relative bg-white rounded-lg shadow-sm border border-gray-100 p-8 ${
                                    hasBeenVisible ? 'animate-slide-in-up' : 'opacity-0'
                                }`}
                                style={{ animationDelay: `${(index + 2) * 200}ms` }}
                            >
                                {/* Timeline dot */}
                                <div className="absolute -left-3 top-8 w-6 h-6 bg-primary rounded-full border-4 border-white shadow-lg" />

                                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                                    <div>
                                        <h3 className="text-xl font-semibold text-text-primary mb-2">
                                            {experience.position}
                                        </h3>
                                        <div className="flex items-center space-x-4 text-text-secondary mb-2">
                                            <span className="font-medium">{experience.company}</span>
                                            <div className="flex items-center space-x-1">
                                                <MapPin className="w-4 h-4" />
                                                <span>{experience.location}</span>
                                            </div>
                                        </div>
                                        <div className="flex items-center space-x-1 text-text-secondary">
                                            <Calendar className="w-4 h-4" />
                                            <span>{formatDateRange(experience.startDate, experience.endDate)}</span>
                                        </div>
                                    </div>
                                </div>

                                <p className="text-text-secondary mb-6 leading-relaxed">
                                    {experience.description}
                                </p>

                                <div className="mb-6">
                                    <h4 className="font-semibold text-text-primary mb-3">Key Achievements:</h4>
                                    <ul className="space-y-2">
                                        {experience.achievements.map((achievement, achievementIndex) => (
                                            <li key={achievementIndex} className="flex items-start space-x-3">
                                                <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0" />
                                                <span className="text-text-secondary">{achievement}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div>
                                    <h4 className="font-semibold text-text-primary mb-3">Technologies Used:</h4>
                                    <div className="flex flex-wrap gap-2">
                                        {experience.technologies.map((tech) => (
                                            <span
                                                key={tech}
                                                className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium"
                                            >
                        {tech}
                      </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}