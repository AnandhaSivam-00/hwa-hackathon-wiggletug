import React from 'react'

const ZigZagDivider = () => {
    return (
        <div aria-hidden="true" className="mt-12 flex items-center gap-2 sm:mt-16">
            <span className="h-px flex-1 bg-border" />
            <svg viewBox="0 0 96 16" className="h-4 w-24 text-accent">
                <path
                    d="M2 12 14 4l12 8 12-8 12 8 12-8 12 8 12-8"
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="3"
                />
            </svg>
            <span className="h-px flex-1 bg-border" />
        </div>
    )
}

export default ZigZagDivider