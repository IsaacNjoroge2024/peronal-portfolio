import { useEffect, useRef, useState } from 'react'

interface UseIntersectionObserverOptions {
    threshold?: number
    root?: Element | null
    rootMargin?: string
}

export function useIntersectionObserver<T extends HTMLElement = HTMLElement>(
    options: UseIntersectionObserverOptions = {}
) {
    const [isVisible, setIsVisible] = useState(false)
    const [hasBeenVisible, setHasBeenVisible] = useState(false)
    const elementRef = useRef<T>(null)

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                setIsVisible(entry.isIntersecting)
                if (entry.isIntersecting && !hasBeenVisible) {
                    setHasBeenVisible(true)
                }
            },
            {
                threshold: options.threshold || 0.1,
                root: options.root || null,
                rootMargin: options.rootMargin || '0px',
            }
        )

        const currentElement = elementRef.current
        if (currentElement) {
            observer.observe(currentElement)
        }

        return () => {
            if (currentElement) {
                observer.unobserve(currentElement)
            }
        }
    }, [options.threshold, options.root, options.rootMargin, hasBeenVisible])

    return { elementRef, isVisible, hasBeenVisible }
}