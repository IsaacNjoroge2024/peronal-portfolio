import { Github, Linkedin, Mail, Twitter } from 'lucide-react'
import Link from 'next/link'

export function Footer() {
    const currentYear = new Date().getFullYear()

    const socialLinks = [
        { icon: Github, href: 'https://github.com/IsaacNjoroge2024', label: 'GitHub' },
        { icon: Linkedin, href: 'https://www.linkedin.com/in/isaac-njoroge-aabb6b34a/', label: 'LinkedIn' },
        { icon: Twitter, href: 'https://twitter.com/isaacnjoroge', label: 'Twitter' },
        { icon: Mail, href: 'mailto:isaacnj02@gmail.com', label: 'Email' },
    ]

    return (
        <footer className="bg-gray-50 border-t border-gray-200">
            <div className="container py-12">
                <div className="flex flex-col items-center space-y-6">
                    <div className="flex items-center space-x-6">
                        {socialLinks.map(({ icon: Icon, href, label }) => (
                            <Link
                                key={label}
                                href={href}
                                className="text-text-secondary hover:text-primary transition-colors duration-200"
                                aria-label={label}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <Icon size={20} />
                            </Link>
                        ))}
                    </div>

                    <div className="text-center text-text-secondary">
                        <p>&copy; {currentYear} Isaac Njoroge. All rights reserved.</p>
                        <p className="text-sm mt-1">Built with Next.js, TypeScript, and Tailwind CSS</p>
                    </div>
                </div>
            </div>
        </footer>
    )
}