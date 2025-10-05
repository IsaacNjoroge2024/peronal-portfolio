export function ConstructionIcon({ className }: { className?: string }) {
    return (
        <svg
            viewBox="0 0 100 100"
            className={className}
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
        >
            {/* Construction helmet */}
            <circle cx="50" cy="40" r="20" fill="#F59E0B" />
            <rect x="45" y="25" width="10" height="5" rx="2" fill="#FCD34D" />

            {/* Tools */}
            <g className="animate-construction">
                {/* Gear */}
                <circle cx="30" cy="70" r="8" fill="#64748B" />
                <circle cx="30" cy="70" r="4" fill="white" />
                <rect x="26" y="62" width="8" height="2" fill="#64748B" />
                <rect x="26" y="76" width="8" height="2" fill="#64748B" />
                <rect x="22" y="66" width="2" height="8" fill="#64748B" />
                <rect x="36" y="66" width="2" height="8" fill="#64748B" />
            </g>

            {/* Wrench */}
            <rect x="65" y="65" width="3" height="15" rx="1" fill="#64748B" transform="rotate(45 67 72)" />
            <circle cx="70" cy="75" r="3" fill="none" stroke="#64748B" strokeWidth="2" />

            {/* Warning stripes */}
            <rect x="10" y="85" width="80" height="4" fill="#F59E0B" />
            <rect x="15" y="89" width="70" height="4" fill="#1F2937" />

            {/* Caution text */}
            <text x="50" y="96" textAnchor="middle" fill="#64748B" fontSize="6" fontFamily="monospace">
                WORK IN PROGRESS
            </text>
        </svg>
    )
}