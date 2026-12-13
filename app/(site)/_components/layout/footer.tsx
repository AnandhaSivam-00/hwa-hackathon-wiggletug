'use client'

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, useSyncExternalStore } from "react";
import { useGSAP } from "@gsap/react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowUpRight01Icon } from "@hugeicons/core-free-icons";

import { Button } from "../../../_components/ui/button";

import { useDependenciesCheck } from "@/lib/providers/dependencies-check-provider";
import { SHOP_LINKS, SOCIAL_LINKS, SUPPORT_LINKS } from "@/data/navigation";

const subscribeNoop = () => () => {};
const getClientYear = () => new Date().getFullYear().toString();
const getServerYear = () => null;

/** Site footer with dog pack artwork, responsive navigation, and scroll-triggered reveal. */
const Footer = () => {
    const footerRef = useRef<HTMLElement>(null);
    const footerContentRef = useRef<HTMLDivElement>(null);
    const footerCardRef = useRef<HTMLDivElement>(null);
    const footerHeadingRef = useRef<HTMLParagraphElement>(null);

    const copyrightYear = useSyncExternalStore(subscribeNoop, getClientYear, getServerYear);

    const pathname = usePathname();
    const { isFontLoaded } = useDependenciesCheck();

    useGSAP(
        (_context, contextSafe) => {
            if(
                !footerRef.current ||
                !footerContentRef.current ||
                !footerCardRef.current ||
                !footerHeadingRef.current ||
                !isFontLoaded ||
                !contextSafe
            ) {
                return;
            }

            const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
            if(reducedMotionQuery.matches) {
                return;
            }

            /** Initializes scrubbed wordmark motion and card stagger triggers after scroll reset. */
            const setupAnimations = contextSafe(() => {
                const heading = footerHeadingRef.current;
                const content = footerContentRef.current;
                const card = footerCardRef.current;

                if(!heading || !content || !card) {
                    return;
                }

                const hasScrollRunway = ScrollTrigger.maxScroll(window) > 60;

                if(hasScrollRunway) {
                    gsap.fromTo(
                        heading,
                        {
                            yPercent: () => (window.innerWidth >= 1024 ? 85 : 55),
                        },
                        {
                            yPercent: 0,
                            ease: "none",
                            scrollTrigger: {
                                trigger: content,
                                start: "clamp(top bottom)",
                                end: "clamp(bottom bottom)",
                                id: "footer-wordmark",
                                scrub: 0.45,
                                invalidateOnRefresh: true,
                            },
                        }
                    );
                }
                else {
                    gsap.set(heading, { yPercent: 0 });
                }

                const timeline = gsap.timeline({
                    scrollTrigger: {
                        trigger: card,
                        start: "top 90%",
                        id: "footer-card",
                        once: true,
                        invalidateOnRefresh: true,
                    },
                    defaults: { ease: "power3.out" },
                });

                timeline
                    .from(card, {
                        y: () => (window.innerWidth >= 1024 ? 36 : 24),
                        duration: 0.7,
                    })
                    .from(
                        "[data-footer-dogs]",
                        {
                            yPercent: 22,
                            autoAlpha: 0,
                            duration: 0.75,
                        },
                        "<0.08"
                    )
                    .from(
                        "[data-footer-social]",
                        {
                            y: 16,
                            autoAlpha: 0,
                            scale: 0.92,
                            duration: 0.48,
                            stagger: 0.06,
                            ease: "back.out(1.6)",
                        },
                        "<0.08"
                    )
                    .from(
                        "[data-footer-item]",
                        {
                            y: 18,
                            autoAlpha: 0,
                            duration: 0.55,
                            stagger: 0.08,
                        },
                        "<0.06"
                    )
                    .from(
                        "[data-footer-meta]",
                        {
                            y: 10,
                            autoAlpha: 0,
                            duration: 0.45,
                        },
                        "-=0.3"
                    );
            });

            const rafId = requestAnimationFrame(() => {
                setupAnimations();
                ScrollTrigger.refresh();
            });

            /** Clears animated inline transforms if the user enables reduced motion mid-session. */
            const handleMotionChange = () => {
                if(reducedMotionQuery.matches) {
                    gsap.set(
                        [
                            footerHeadingRef.current,
                            footerCardRef.current,
                            "[data-footer-dogs]",
                            "[data-footer-social]",
                            "[data-footer-item]",
                            "[data-footer-meta]",
                        ],
                        { clearProps: "all" }
                    );
                }
            };

            reducedMotionQuery.addEventListener("change", handleMotionChange);

            return () => {
                cancelAnimationFrame(rafId);
                reducedMotionQuery.removeEventListener("change", handleMotionChange);
            };
        },
        {
            scope: footerRef,
            dependencies: [isFontLoaded, pathname],
            revertOnUpdate: true,
        }
    );

    return (
        <footer
            ref={footerRef}
            className="relative z-0 pt-16 pb-6 sm:pt-24 sm:pb-8 lg:pt-28"
        >
            <div ref={footerContentRef} className="u-container u-container--pad relative">
                <p
                    ref={footerHeadingRef}
                    aria-hidden="true"
                    className="text-wordmark pointer-events-none relative z-0 select-none text-center will-change-transform"
                >
                    Happy Dogs
                </p>

                <div
                    ref={footerCardRef}
                    data-footer-card
                    className="relative z-10 -mt-1.5 flex flex-col overflow-hidden rounded-2xl border border-border/70 bg-accent-soft shadow-soft sm:-mt-3 lg:-mt-5"
                >
                    <div className="footer-card-grid gap-6 px-5 pt-6 sm:gap-8 sm:px-8 sm:pt-10 lg:gap-x-10 lg:gap-y-0 lg:px-12 lg:pt-12">
                        <div className="flex items-center justify-center lg:col-span-5 lg:col-start-1 lg:row-start-1 lg:justify-start lg:py-4">
                            <ul className="flex w-full max-w-sm flex-wrap items-center justify-center gap-3 sm:gap-4 lg:max-w-md lg:justify-between">
                                {SOCIAL_LINKS.map((item) => (
                                    <li key={item.id} data-footer-social>
                                        <Button
                                            asChild
                                            size="icon"
                                            variant="secondary"
                                            className="size-11 rounded-xl border-border/80 bg-card text-foreground shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:bg-foreground hover:text-background sm:h-11 sm:w-12"
                                        >
                                            <Link href={item.href} aria-label={item.label}>
                                                <HugeiconsIcon
                                                    icon={item.icon}
                                                    size={20}
                                                    strokeWidth={1.6}
                                                    aria-hidden={true}
                                                />
                                            </Link>
                                        </Button>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="grid grid-cols-1 gap-6 xs:grid-cols-2 sm:gap-8 lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1 lg:gap-x-10 lg:gap-y-10 lg:pb-12">
                            <nav
                                data-footer-item
                                aria-labelledby="footer-shop-heading"
                            >
                                <h2
                                    id="footer-shop-heading"
                                    className="font-display text-2xl text-balance text-foreground sm:text-3xl"
                                >
                                    Shop
                                </h2>
                                <ul className="mt-3 flex flex-col gap-2 sm:mt-5 sm:gap-3">
                                    {SHOP_LINKS.map((link) => (
                                        <li key={link.label}>
                                            <Link
                                                href={link.href}
                                                className="nav-link-indicator inline-flex min-h-6 items-center py-0.5 text-sm font-medium text-foreground/80 transition-colors hover:text-ring sm:text-base"
                                            >
                                                {link.label}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </nav>

                            <nav
                                data-footer-item
                                aria-labelledby="footer-support-heading"
                            >
                                <h2
                                    id="footer-support-heading"
                                    className="font-display text-2xl text-balance text-foreground sm:text-3xl"
                                >
                                    Support
                                </h2>
                                <ul className="mt-3 flex flex-col gap-2 sm:mt-5 sm:gap-3">
                                    {SUPPORT_LINKS.map((link) => (
                                        <li key={link.label}>
                                            <Link
                                                href={link.href}
                                                className="nav-link-indicator inline-flex min-h-6 items-center py-0.5 text-sm font-medium text-foreground/80 transition-colors hover:text-ring sm:text-base"
                                            >
                                                {link.label}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </nav>

                            <div
                                data-footer-item
                                className="flex w-full items-end justify-center xs:col-span-2 sm:justify-end"
                            >
                                <Button asChild size="lg" className="w-full sm:w-auto">
                                    <Link href="/shop/product">
                                        Shop Now
                                        <HugeiconsIcon
                                            icon={ArrowUpRight01Icon}
                                            size={18}
                                            strokeWidth={2.2}
                                            aria-hidden={true}
                                        />
                                    </Link>
                                </Button>
                            </div>
                        </div>

                        <div
                            aria-hidden="true"
                            className="footer-dogs-stage mx-auto w-full max-w-sm sm:max-w-md lg:col-span-5 lg:col-start-1 lg:row-start-2 lg:mx-0 lg:max-w-none lg:self-end"
                        >
                            <Image
                                data-footer-dogs
                                src="/footer-bg-img.png"
                                alt=""
                                width={3035}
                                height={1261}
                                quality={100}
                                sizes="(max-width: 1023px) 260vw, 125vw"
                                loading="lazy"
                                unoptimized
                                className="footer-dogs-artwork pointer-events-none select-none"
                            />
                        </div>
                    </div>
                </div>

                <div data-footer-meta className="mt-4 px-2 sm:mt-5">
                    <p className="text-center text-xs font-normal text-pretty text-muted-foreground sm:text-sm">
                        &copy; {copyrightYear ? `${copyrightYear} ` : null}Happy Dogs Robotics - All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;