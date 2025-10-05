import { ChevronDown } from 'lucide-react'
import { Avatar } from '@/components/ui/Avatar'
import { Button } from '@/components/ui/Button'

export function Hero() {
    return (
        <section id="hero" className="min-h-screen flex items-center justify-center bg-dots relative overflow-hidden">
            {/* Animated background dots */}
            <div className="absolute inset-0 overflow-hidden">
                {[...Array(20)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute w-1 h-1 bg-primary/20 rounded-full animate-drift"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            animationDelay: `${Math.random() * 8}s`,
                        }}
                    />
                ))}
            </div>

            <div className="container text-center relative z-10">
                <Avatar />

                <div className="space-y-6 max-w-3xl mx-auto">
                    <div className="space-y-4">
                        <h1 className="text-4xl md:text-6xl font-bold text-text-primary opacity-0 animate-slide-in-up stagger-1">
                            Hi, I'm Isaac Njoroge 👋
                        </h1>

                        <h2 className="text-2xl md:text-3xl text-text-secondary opacity-0 animate-slide-in-up stagger-2">
                            Backend Software Engineer
                        </h2>

                        <p className="text-lg md:text-xl text-text-secondary max-w-2xl mx-auto opacity-0 animate-slide-in-up stagger-3">
                            I build scalable backend systems and love clean code that solves real problems.
                            Passionate about Java, Spring Boot, and creating robust APIs.
                        </p>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 opacity-0 animate-slide-in-up stagger-4">
                        <Button size="lg">
                            <a href="#projects">View My Work</a>
                        </Button>
                        <Button variant="outline" size="lg">
                            <a href="#contact">Contact Me</a>
                        </Button>
                    </div>
                </div>

                {/* Scroll indicator */}
                <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 opacity-0 animate-slide-in-up stagger-5">
                    <div className="flex flex-col items-center space-y-2 text-text-secondary">
                        <span className="text-sm">Scroll to explore</span>
                        <ChevronDown size={20} className="animate-bounce-soft" />
                    </div>
                </div>
            </div>
        </section>
    )
}