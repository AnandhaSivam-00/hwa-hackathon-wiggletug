import { SVGProps } from "react"

interface DogMarkProps {
    className?: string;
}


export const DogMark = ({ className }: DogMarkProps) => {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" className={className}>
            <rect width="64" height="64" rx="16" fill="#FB6107" />
            <g fill="#FEFAE0">
                <ellipse cx="32" cy="40" rx="11" ry="9" />
                <ellipse cx="19" cy="27" rx="5" ry="6.5" transform="rotate(-18 19 27)" />
                <ellipse cx="45" cy="27" rx="5" ry="6.5" transform="rotate(18 45 27)" />
                <ellipse cx="27" cy="18" rx="4.6" ry="6" />
                <ellipse cx="37" cy="18" rx="4.6" ry="6" />
            </g>
        </svg>
    )
}

export const ZigZagLineAnimated = () => {
    return (
        <svg
            data-hero-zig
            width="210"
            height="12"
            viewBox="0 0 210 12"
            fill="none"
            aria-hidden="true"
            className="mt-6"
        >
            <path
                d="M2 9 L19 3 L36 9 L53 3 L70 9 L87 3 L104 9 L121 3 L138 9 L155 3 L172 9 L189 3 L206 9"
                stroke="#DDA15E"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="12 10"
                className="animate-zig"
            />
        </svg>
    )
}

export const ZigZagRopeVisual = () => {
    return (
        <div className="bg-accent-soft rounded-lg p-3 flex flex-col gap-2">
            <div
                className="flex items-center justify-between text-xs font-semibold text-muted-foreground">
                <span>Dynamic Arc Sweep</span>
                <span className="text-primary font-bold">120° Wide Coverage</span>
            </div>
            <div className="h-28 w-full relative flex items-center justify-center overflow-hidden">
                <svg className="w-full h-full text-ring" fill="none" stroke="currentColor"
                    viewBox="0 0 280 100">
                    <rect fill="currentColor" fillOpacity="0.15" height="22" rx="4"
                        stroke="currentColor" strokeWidth="2" width="30" x="125" y="8"></rect>
                    <circle cx="140" cy="19" fill="#FB6107" r="3"></circle>
                    <path d="M 140 28 Q 70 50 40 85" stroke="#FB6107" strokeDasharray="3 3"
                        strokeLinecap="round" strokeWidth="3"></path>
                    <path d="M 140 28 Q 140 60 140 88" stroke="#546341" strokeLinecap="round"
                        strokeWidth="3"></path>
                    <path d="M 140 28 Q 210 50 240 85" stroke="#FB6107" strokeDasharray="3 3"
                        strokeLinecap="round" strokeWidth="3"></path>
                    <circle cx="40" cy="85" fill="#DDA15E" r="6"></circle>
                    <circle cx="140" cy="88" fill="#546341" r="7"></circle>
                    <circle cx="240" cy="85" fill="#DDA15E" r="6"></circle>
                </svg>
            </div>
            <span
                className="text-center text-xs text-muted-foreground font-medium">Kinetic
                Left-to-Right Oscillations vs Dead Straight Lines</span>
        </div>
    )
}

export const TensionSpringVisual = () => {
    return (
        <div className="bg-accent-soft rounded-lg p-3 flex flex-col gap-2">
            <div
                className="flex items-center justify-between text-xs font-semibold text-muted-foreground">
                <span>Coil Resistance</span>
                <span className="text-ring font-bold">Safe Elastic Damper</span>
            </div>
            <div className="h-28 w-full relative flex items-center justify-center">
                <svg className="w-full h-full text-ring" fill="none" viewBox="0 0 280 100">
                    <line stroke="#8e7065" strokeLinecap="round" strokeWidth="4" x1="20" x2="20"
                        y1="20" y2="80"></line>
                    <path
                        d="M 20 50 L 50 50 L 60 30 L 75 70 L 90 30 L 105 70 L 120 30 L 135 70 L 150 50 L 190 50"
                        stroke="#546341" strokeLinecap="round" strokeLinejoin="round"
                        strokeWidth="3"></path>
                    <rect fill="#BC6C25" height="16" rx="4" width="22" x="190" y="42"></rect>
                    <path d="M 212 50 C 230 45, 245 55, 265 50" stroke="#FB6107"
                        strokeLinecap="round" strokeWidth="4"></path>
                </svg>
            </div>
            <span
                className="text-center text-xs text-muted-foreground font-medium">Internal
                shock absorber protects canine jaw and neck</span>
        </div>
    )
}

export const ScheduledRhythmVisual = () => {
    return (
        <div className="bg-accent-soft rounded-lg p-3 flex flex-col gap-2">
            <div
                className="flex items-center justify-between text-xs font-semibold text-muted-foreground">
                <span>Cadence Pacing</span>
                <span className="text-brand-500 font-bold">Interval Routine</span>
            </div>
            <div className="h-28 w-full flex items-end justify-between px-3 pb-2 gap-2">
                <div
                    className="flex-1 bg-primary h-16 rounded-t flex flex-col items-center justify-center text-primary-foreground">
                    <span className="text-xs font-bold">PLAY</span>
                    <span className="text-xs">20m</span>
                </div>
                <div
                    className="flex-1 bg-secondary h-8 rounded-t flex flex-col items-center justify-center text-muted-foreground">
                    <span className="text-xs font-bold">REST</span>
                    <span className="text-xs">40m</span>
                </div>
                <div
                    className="flex-1 bg-primary h-20 rounded-t flex flex-col items-center justify-center text-primary-foreground">
                    <span className="text-xs font-bold">TUG</span>
                    <span className="text-xs">30m</span>
                </div>
                <div
                    className="flex-1 bg-secondary h-10 rounded-t flex flex-col items-center justify-center text-muted-foreground">
                    <span className="text-xs font-bold">NAP</span>
                    <span className="text-xs">60m</span>
                </div>
            </div>
            <span
                className="text-center text-xs text-muted-foreground font-medium">Prevents
                overstimulation and protects domestic harmony</span>
        </div>
    )
}

export const DummyCreditCard = (props: SVGProps<SVGSVGElement>) => {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" width="1em" height="1em" {...props}><path fill="#ffc107" d="M116.34 101.95H11.67c-4.2 0-7.63-3.43-7.63-7.63V33.68c0-4.2 3.43-7.63 7.63-7.63h104.67c4.2 0 7.63 3.43 7.63 7.63v60.64c0 4.2-3.43 7.63-7.63 7.63"/><path fill="#424242" d="M4.03 38.88h119.95v16.07H4.03z"/><path fill="#fff" d="M114.2 74.14H13.87c-.98 0-1.79-.8-1.79-1.79v-8.41c0-.98.8-1.79 1.79-1.79H114.2c.98 0 1.79.8 1.79 1.79v8.41c-.01.98-.81 1.79-1.79 1.79"/><path fill="none" stroke="#424242" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="2" d="M23.98 70.49c.56-1.08.71-2.34 1.21-3.45s1.59-2.14 2.79-1.95c1.11.18 1.8 1.29 2.21 2.33c.57 1.45.88 3 .92 4.56c.01.32-.01.67-.22.92c-.37.42-1.13.21-1.42-.27s-.22-1.09-.09-1.64c.62-2.55 2.62-4.72 5.11-5.54c.26-.09.53-.16.8-.11c.58.11.9.71 1.16 1.23c.61 1.19 1.35 2.32 2.2 3.35c.34.42.73.83 1.25.99c1.71.5 2.7-2.02 4.35-2.69c1.98-.8 3.91 1.29 6.01 1.68c3.07.57 4.7-1.82 7.39-2.43c.36-.08.75-.13 1.11-.03c.66.19 1.07.82 1.46 1.39c.91 1.34 2.21 2.66 3.83 2.67c1.03.01 1.98-.52 2.92-.97c3.33-1.59 7.26-2.25 10.74-1.03"/></svg>
    )
}

export const NfcSymbol = (props: SVGProps<SVGSVGElement>) => {
    return (
        <svg preserveAspectRatio="none" overflow="visible" width="1em" height="1em" viewBox="0 0 63 63" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
            <g id="wifi-01">
                <path id="Vector" d="M21 37.1875C26.0667 31.8542 34.9333 31.8542 40 37.1875" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" stroke="#141B34" />
                <path id="Vector_2" d="M47 29.1875C37.4361 19.8542 24.1538 19.8542 14 29.1875" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" stroke="#141B34" />
                <path id="Vector_3" d="M5 21.1875C21.1053 6.5209 39.8947 6.52087 56 21.1872" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" stroke="#141B34" />
                <line id="Line 11" x1="25.5" y1="45.5" x2="36.5" y2="45.5" strokeWidth="3" strokeLinecap="round" stroke="#141B34" />
            </g>
        </svg>
    )
}