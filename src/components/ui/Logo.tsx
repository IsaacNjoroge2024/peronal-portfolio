import Link from 'next/link'

export function Logo() {
    return (
        <Link href="/" className="flex items-center space-x-2 group">
            <div className="w-8 h-8 bg-primary text-white rounded-lg flex items-center justify-center font-bold text-lg transition-transform duration-200 group-hover:scale-105">
                IN
            </div>
            <span className="font-semibold text-lg text-text-primary hidden sm:block">
        Isaac Njoroge
      </span>
        </Link>
    )
}