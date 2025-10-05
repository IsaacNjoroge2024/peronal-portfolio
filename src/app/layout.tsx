import type {Metadata} from 'next'
import {Inter, JetBrains_Mono} from 'next/font/google'
import './globals.css'
import {Providers} from '@/components/providers'

const inter = Inter({
    subsets: ['latin'],
    variable: '--font-inter',
})

const jetbrainsMono = JetBrains_Mono({
    subsets: ['latin'],
    variable: '--font-jetbrains-mono',
})

export const metadata: Metadata = {
    title: 'Isaac Njoroge - Backend Software Engineer',
    description: 'Backend Software Engineer specializing in Java, Spring Boot, and scalable systems. Building robust APIs and microservices.',
    keywords: ['Backend Developer', 'Software Engineer', 'Java', 'Spring Boot', 'API', 'Microservices', 'Kenya'],
    authors: [{name: 'Isaac Njoroge'}],
    creator: 'Isaac Njoroge',
    openGraph: {
        type: 'website',
        locale: 'en_US',
        url: 'https://isaacnjoroge.dev',
        title: 'Isaac Njoroge - Backend Software Engineer',
        description: 'Backend Software Engineer specializing in Java, Spring Boot, and scalable systems.',
        siteName: 'Isaac Njoroge Portfolio',
        images: [
            {
                url: 'https://isaacnjoroge.dev/og-image.jpg',
                width: 1200,
                height: 630,
                alt: 'Isaac Njoroge - Backend Software Engineer',
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Isaac Njoroge - Backend Software Engineer',
        description: 'Backend Software Engineer specializing in Java, Spring Boot, and scalable systems.',
        images: ['https://isaacnjoroge.dev/og-image.jpg'],
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
        },
    },
    verification: {
        google: 'your-google-verification-code',
    },
}

export default function RootLayout({
                                       children,
                                   }: {
    children: React.ReactNode
}) {
    return (
        <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
        <body className="font-sans antialiased">
        <Providers>
            {children}
        </Providers>
        </body>
        </html>
    )
}