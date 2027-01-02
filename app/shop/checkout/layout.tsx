import Link from "next/link"
import Image from "next/image"
import { ReactNode } from "react"

import { Toaster } from "@/app/_components/ui/sonner"

export default function CheckoutLayout({ children }: { children: ReactNode }) {
    return (
        <main className="w-full min-dvh flex flex-col md:h-dvh md:overflow-hidden">
            <nav className="w-full h-auto shrink-0 container-hd py-5 md:py-3 lg:py-4">
                <Link
                    href="/"
                    aria-label="WiggleTug home"
                    className="flex min-w-0 items-center gap-2 justify-self-start rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                    <Image
                        src="/happy-dogs-logo-text.svg"
                        alt=""
                        width={50}
                        height={50}
                        className="w-30 h-10 shrink-0"
                    />
                </Link>
            </nav>
            
            {children}

            <Toaster position="top-right" />
        </main>
    )
}