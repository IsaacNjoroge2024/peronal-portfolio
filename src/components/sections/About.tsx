'use client'

import { Coffee, MapPin, Code, Heart } from 'lucide-react'
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver'

export function About() {
    const { elementRef, hasBeenVisible } = useIntersectionObserver<HTMLDivElement>()

    const highlights = [
        {
            icon: Code,
            text: "1+ years building scalable backend systems"
        },
        {
            icon: MapPin,
            text: "Based in Nairobi, Kenya"
        },
        {
            icon: Coffee,
            text: "Fueled by coffee and clean code"
        },
        {
            icon: Heart,
            text: "Passionate about solving real problems"
        }
    ]

    return (
        <section id="about" className="py-20 bg-surface">
            <div className="container">
                <div ref={elementRef} className="max-w-4xl mx-auto text-center">
                    <h2 className={`text-3xl md:text-4xl font-bold text-text-primary mb-8 ${
                        hasBeenVisible ? 'animate-slide-in-up' : 'opacity-0'
                    }`}>
                        About Me
                    </h2>

                    <div className={`prose prose-lg mx-auto mb-12 ${
                        hasBeenVisible ? 'animate-slide-in-up animation-delay-200' : 'opacity-0'
                    }`}>
                        <p className="text-text-secondary leading-relaxed">
                            I'm a passionate Backend Software Engineer with a deep love for building robust,
                            scalable systems that power amazing user experiences. My journey in tech started
                            with curiosity about how things work behind the scenes, and it's evolved into a
                            mission to create clean, efficient code that solves real-world problems.
                        </p>

                        <p className="text-text-secondary leading-relaxed">
                            When I'm not architecting APIs or optimizing database queries, you'll find me
                            exploring new technologies, contributing to open source projects, or sharing
                            knowledge with the developer community. I believe in the power of continuous
                            learning and collaboration to drive innovation.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {highlights.map((highlight, index) => {
                            const Icon = highlight.icon
                            return (
                                <div
                                    key={index}
                                    className={`flex flex-col items-center p-6 bg-white rounded-lg shadow-sm ${
                                        hasBeenVisible ? 'animate-slide-in-up' : 'opacity-0'
                                    }`}
                                    style={{ animationDelay: `${(index + 2) * 200}ms` }}
                                >
                                    <Icon className="w-8 h-8 text-primary mb-3" />
                                    <p className="text-text-secondary text-center">{highlight.text}</p>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </div>
        </section>
    )
}