interface StatusIndicatorProps {
    status: 'online' | 'busy' | 'away'
    text?: string
}

export function StatusIndicator({ status, text }: StatusIndicatorProps) {
    const statusConfig = {
        online: { color: 'bg-green-500', text: text || 'Online' },
        busy: { color: 'bg-red-500', text: text || 'Busy' },
        away: { color: 'bg-yellow-500', text: text || 'Away' },
    }

    const { color, text: statusText } = statusConfig[status]

    return (
        <div className="flex items-center space-x-2 text-sm">
            <div className={`w-2 h-2 rounded-full animate-pulse-dot ${color}`} />
            <span className="text-text-secondary">{statusText}</span>
        </div>
    )
}