'use client'

import { useState } from 'react'
import { Mail, Phone, MapPin, Github, Linkedin, Twitter, Send } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { StatusIndicator } from '@/components/ui/StatusIndicator'
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver'
import { useApiStatus } from '@/hooks/useApiStatus'

interface FormData {
    name: string
    email: string
    message: string
}

export function Contact() {
    const { elementRef, hasBeenVisible } = useIntersectionObserver<HTMLDivElement>()
    const apiStatus = useApiStatus()

    const [formData, setFormData] = useState<FormData>({
        name: '',
        email: '',
        message: ''
    })

    const [submitStatus, setSubmitStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
    const [showSuccess, setShowSuccess] = useState(false)

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setSubmitStatus('sending')

        try {
            // Simulate API call - replace with actual API call
            await new Promise(resolve => setTimeout(resolve, 1000))

            setSubmitStatus('sent')
            setFormData({ name: '', email: '', message: '' })
            setShowSuccess(true)

            // Hide success message after 5 seconds
            setTimeout(() => setShowSuccess(false), 5000)
        } catch (error) {
            setSubmitStatus('error')
            setTimeout(() => setSubmitStatus('idle'), 3000)
        }
    }

    const contactInfo = [
        {
            icon: Mail,
            label: 'Email',
            value: 'isaacnj02@gmail.com',
            href: 'mailto:isaacnj02@gmail.com'
        },
        {
            icon: MapPin,
            label: 'Location',
            value: 'Nairobi, Kenya',
            href: null
        }
    ]

    const socialLinks = [
        {
            icon: Github,
            label: 'GitHub',
            href: 'https://github.com/IsaacNjoroge2024',
            username: 'IsaacNjoroge2024'
        },
        {
            icon: Linkedin,
            label: 'LinkedIn',
            href: 'https://linkedin.com/in/isaacnjoroge',
            username: 'Isaac Njoroge'
        },
        {
            icon: Twitter,
            label: 'Twitter',
            href: 'https://twitter.com/isaacnjoroge',
            username: '@isaacnjoroge'
        }
    ]

    return (
        <section id="contact" className="py-20 bg-surface">
            <div className="container">
                <div ref={elementRef}>
                    <h2 className={`text-3xl md:text-4xl font-bold text-center text-text-primary mb-4 ${
                        hasBeenVisible ? 'animate-slide-in-up' : 'opacity-0'
                    }`}>
                        Let's Work Together
                    </h2>

                    <p className={`text-text-secondary text-center max-w-2xl mx-auto mb-12 ${
                        hasBeenVisible ? 'animate-slide-in-up animation-delay-200' : 'opacity-0'
                    }`}>
                        I'm always interested in new opportunities and exciting projects.
                        Let's discuss how we can build something amazing together.
                    </p>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
                        {/* Contact Information */}
                        <div className={`space-y-8 ${
                            hasBeenVisible ? 'animate-slide-in-up animation-delay-400' : 'opacity-0'
                        }`}>
                            <div>
                                <h3 className="text-xl font-semibold text-text-primary mb-6">Get In Touch</h3>

                                <div className="space-y-4 mb-8">
                                    {contactInfo.map(({ icon: Icon, label, value, href }) => (
                                        <div key={label} className="flex items-center space-x-3">
                                            <Icon className="w-5 h-5 text-primary" />
                                            <div>
                                                <p className="text-sm text-text-secondary">{label}</p>
                                                {href ? (
                                                    <a
                                                        href={href}
                                                        className="text-text-primary hover:text-primary transition-colors duration-200"
                                                    >
                                                        {value}
                                                    </a>
                                                ) : (
                                                    <p className="text-text-primary">{value}</p>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* API Status */}
                                <div className="mb-8">
                                    <StatusIndicator
                                        status={apiStatus.isSuccess ? 'online' : 'away'}
                                        text={apiStatus.isSuccess ? 'Backend API Online' : 'Backend API Checking...'}
                                    />
                                </div>
                            </div>

                            <div>
                                <h3 className="text-xl font-semibold text-text-primary mb-6">Follow Me</h3>
                                <div className="space-y-4">
                                    {socialLinks.map(({ icon: Icon, label, href, username }) => (
                                        <a
                                            key={label}
                                            href={href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center space-x-3 text-text-secondary hover:text-primary transition-colors duration-200 group"
                                        >
                                            <Icon className="w-5 h-5" />
                                            <div>
                                                <p className="text-sm">{label}</p>
                                                <p className="group-hover:text-primary transition-colors duration-200">
                                                    {username}
                                                </p>
                                            </div>
                                        </a>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div className={`${
                            hasBeenVisible ? 'animate-slide-in-up animation-delay-600' : 'opacity-0'
                        }`}>
                            <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-sm">
                                <h3 className="text-xl font-semibold text-text-primary mb-6">Send a Message</h3>

                                <div className="space-y-6">
                                    <div>
                                        <label htmlFor="name" className="block text-sm font-medium text-text-primary mb-2">
                                            Name
                                        </label>
                                        <input
                                            type="text"
                                            id="name"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleInputChange}
                                            required
                                            className="form-input"
                                            placeholder="Your full name"
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="email" className="block text-sm font-medium text-text-primary mb-2">
                                            Email
                                        </label>
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleInputChange}
                                            required
                                            className="form-input"
                                            placeholder="your.email@example.com"
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="message" className="block text-sm font-medium text-text-primary mb-2">
                                            Message
                                        </label>
                                        <textarea
                                            id="message"
                                            name="message"
                                            value={formData.message}
                                            onChange={handleInputChange}
                                            required
                                            rows={5}
                                            className="form-textarea"
                                            placeholder="Tell me about your project or how I can help..."
                                        />
                                    </div>

                                    <Button
                                        type="submit"
                                        disabled={submitStatus === 'sending'}
                                        className="w-full"
                                    >
                                        {submitStatus === 'sending' ? (
                                            'Sending...'
                                        ) : (
                                            <>
                                                <Send className="w-4 h-4 mr-2" />
                                                Send Message
                                            </>
                                        )}
                                    </Button>
                                </div>

                                {/* Success Message */}
                                {showSuccess && (
                                    <div className="mt-6 p-4 bg-green-50 border border-green-200 text-green-800 rounded-lg animate-fade-in">
                                        <p className="font-medium">Message sent successfully!</p>
                                        <p className="text-sm mt-1">Thanks for reaching out! I'll get back to you as soon as possible.</p>
                                    </div>
                                )}

                                {/* Error Message */}
                                {submitStatus === 'error' && (
                                    <div className="mt-6 p-4 bg-red-50 border border-red-200 text-red-800 rounded-lg animate-fade-in">
                                        <p className="font-medium">Something went wrong!</p>
                                        <p className="text-sm mt-1">Please try again or reach out via email directly.</p>
                                    </div>
                                )}
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}