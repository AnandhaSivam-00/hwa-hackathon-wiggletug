import Link from "next/link"
import Image from "next/image"
import { ReactNode } from "react"

export default function CheckoutLayout({ children }: { children: ReactNode }) {
    return (
        <main className="w-full min-h-screen">
            <nav className="w-full h-auto container-hd py-5">
                <Link
                    href="/"
                    aria-label="WiggleTug home"
                    className="flex min-w-0 items-center gap-2 justify-self-start rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background bg-primary-foreground px-2 py-1"
                >
                    <Image
                        src="/wiggle-tug-icon.png"
                        alt=""
                        width={36}
                        height={36}
                        className="size-8 shrink-0 sm:size-9"
                    />
                    <span className="max-[380px]:hidden font-display text-base leading-none text-foreground sm:text-xl">
                        WiggleTug
                    </span>
                </Link>
            </nav>

            {children}
        </main>
    )
}