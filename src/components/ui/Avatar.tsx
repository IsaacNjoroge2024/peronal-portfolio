export function Avatar() {
    return (
        <div className="relative">
            <div className="w-32 h-32 mx-auto mb-8">
                <svg
                    viewBox="0 0 200 200"
                    className="w-full h-full animate-float"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    {/* Background circle */}
                    <circle cx="100" cy="100" r="90" fill="#3B82F6" opacity="0.1" />

                    {/* Avatar icon */}
                    <circle cx="100" cy="80" r="25" fill="#3B82F6" />
                    <path
                        d="M60 140 Q100 120 140 140 Q140 160 100 165 Q60 160 60 140"
                        fill="#3B82F6"
                    />

                    {/* Status dot */}
                    <circle cx="130" cy="70" r="8" fill="#10B981" className="animate-pulse-dot" />
                </svg>
            </div>

            {/* Online status */}
            <div className="flex items-center justify-center space-x-2 text-sm text-text-secondary">
                <div className="w-2 h-2 bg-accent rounded-full animate-pulse-dot" />
                <span>Available for opportunities</span>
            </div>
        </div>
    )
}