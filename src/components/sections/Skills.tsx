'use client'

import { useIntersectionObserver } from '@/hooks/useIntersectionObserver'

const skillCategories = [
    {
        title: 'Backend',
        skills: [
            { name: 'Java', proficiency: 90 },
            { name: 'Spring Boot', proficiency: 85 },
            { name: 'PostgreSQL', proficiency: 80 },
            { name: 'Redis', proficiency: 75 },
            { name: 'REST APIs', proficiency: 90 },
            { name: 'Microservices', proficiency: 70 },
        ]
    },
    {
        title: 'Frontend',
        skills: [
            { name: 'React', proficiency: 75 },
            { name: 'TypeScript', proficiency: 80 },
            { name: 'Next.js', proficiency: 70 },
            { name: 'Tailwind CSS', proficiency: 85 },
            { name: 'JavaScript', proficiency: 85 },
        ]
    },
    {
        title: 'Tools & Cloud',
        skills: [
            { name: 'AWS', proficiency: 70 },
            { name: 'Docker', proficiency: 65 },
            { name: 'Git', proficiency: 90 },
            { name: 'Postman', proficiency: 85 },
            { name: 'IntelliJ IDEA', proficiency: 90 },
            { name: 'Linux', proficiency: 75 },
        ]
    }
]

function SkillBar({ name, proficiency, delay }: { name: string; proficiency: number; delay: number }) {
    const { elementRef, hasBeenVisible } = useIntersectionObserver<HTMLDivElement>()

    return (
        <div ref={elementRef} className="mb-4">
            <div className="flex justify-between items-center mb-2">
                <span className="text-text-primary font-medium">{name}</span>
                <span className="text-text-secondary text-sm">{proficiency}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                    className="bg-gradient-to-r from-primary to-accent h-2 rounded-full transition-all duration-1000 ease-out"
                    style={{
                        width: hasBeenVisible ? `${proficiency}%` : '0%',
                        transitionDelay: `${delay}ms`
                    }}
                />
            </div>
        </div>
    )
}

export function Skills() {
    const { elementRef, hasBeenVisible } = useIntersectionObserver<HTMLDivElement>()

    return (
        <section id="skills" className="py-20 bg-surface">
            <div className="container">
                <div ref={elementRef}>
                    <h2 className={`text-3xl md:text-4xl font-bold text-center text-text-primary mb-4 ${
                        hasBeenVisible ? 'animate-slide-in-up' : 'opacity-0'
                    }`}>
                        Technologies I Work With
                    </h2>

                    <p className={`text-text-secondary text-center max-w-2xl mx-auto mb-12 ${
                        hasBeenVisible ? 'animate-slide-in-up animation-delay-200' : 'opacity-0'
                    }`}>
                        I'm constantly learning and expanding my toolkit. Here are the technologies
                        I use to bring ideas to life.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                        {skillCategories.map((category, categoryIndex) => (
                            <div
                                key={category.title}
                                className={`bg-white p-6 rounded-lg shadow-sm ${
                                    hasBeenVisible ? 'animate-slide-in-up' : 'opacity-0'
                                }`}
                                style={{ animationDelay: `${(categoryIndex + 2) * 200}ms` }}
                            >
                                <h3 className="text-xl font-semibold text-text-primary mb-6 text-center">
                                    {category.title}
                                </h3>
                                <div className="space-y-4">
                                    {category.skills.map((skill, skillIndex) => (
                                        <SkillBar
                                            key={skill.name}
                                            name={skill.name}
                                            proficiency={skill.proficiency}
                                            delay={categoryIndex * 200 + skillIndex * 100}
                                        />
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}