'use client'

import { useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
    ArrowRight01Icon,
    Happy01Icon,
    SleepingIcon,
    SpiralsIcon,
    Sun01Icon,
} from "@hugeicons/core-free-icons";

import { getLenis } from "@/lib/lenis";
import { TIMELINE } from "@/data/product";
import useScroll from "@/lib/hooks/use-scroll";
import { useDependenciesCheck } from "@/lib/providers/dependencies-check-provider";
import { cn } from "@/lib/utils";

/** Icon lookup for every milestone used in the day timeline */
const STEP_ICONS = {
    sun: Sun01Icon,
    spring: SpiralsIcon,
    nap: SleepingIcon,
    home: Happy01Icon,
} as const;

/** Places milestones across the middle half of the oversized rail */
const positionOf = (index: number, length: number) => `${25 + (index / (length - 1)) * 50}%`;

const TimelineSection = () => {
    const sectionRef = useRef<HTMLElement>(null);
    const progressRef = useRef<HTMLDivElement>(null);
    const trackRef = useRef<HTMLDivElement>(null);
    const pinTriggerRef = useRef<ScrollTrigger | null>(null);
    const didMountRef = useRef(false);
    const [active, setActive] = useState(0);

    const { handleScroll } = useScroll();
    const { isFontLoaded } = useDependenciesCheck();

    const step = TIMELINE[active];
    const Icon = STEP_ICONS[step.icon as keyof typeof STEP_ICONS];
    const progress = active / (TIMELINE.length - 1);

    /** Entrance choreography played once when the section scrolls into view */
    useGSAP(() => {
        if(progressRef.current) {
            gsap.set(progressRef.current, { scaleX: 0, transformOrigin: "left center" });
        }

        if(window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        const media = gsap.matchMedia();

        media.add("(prefers-reduced-motion: no-preference)", () => {
            const timeline = gsap.timeline({
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 72%",
                    once: true,
                },
            });

            timeline
                .from("[data-tl-head] > *", { y: 24, opacity: 0, duration: 0.7, stagger: 0.12, ease: "power3.out" })
                .from("[data-tl-panel]", { y: 56, opacity: 0, duration: 0.95, ease: "power3.out" }, "-=0.35")
                .from("[data-tl-node-dot]", { scale: 0, opacity: 0, duration: 0.45, stagger: 0.09, ease: "back.out(2.2)" }, "-=0.5")
                .from("[data-tl-word]", { x: -36, opacity: 0, duration: 0.8, stagger: 0.12, ease: "power3.out" }, "-=0.55")
                .from("[data-tl-round]", { opacity: 0, duration: 0.5 }, "-=0.55")
                .from("[data-tl-active-label]", { y: 12, opacity: 0, duration: 0.5, ease: "power2.out" }, "-=0.5")
                .from("[data-tl-detail-item]", { y: 16, opacity: 0, duration: 0.55, stagger: 0.08, ease: "power2.out" }, "-=0.45");
        });

        return () => media.revert();
    }, { scope: sectionRef });

    /** Pins the section on desktop and walks the day forward with scroll progress */
    useGSAP(() => {
        const section = sectionRef.current;
        if(!section) return;

        const query = window.matchMedia("(prefers-reduced-motion: no-preference)");
        let trigger: ScrollTrigger | null = null;

        /** Builds or tears down the pin to match the current media query */
        const setupPin = () => {
            trigger?.kill();
            trigger = null;
            pinTriggerRef.current = null;

            if(!query.matches) {
                gsap.set(section, { clearProps: "minHeight" });
                return;
            }

            // Drops any pin left behind by a previous mount or hot reload
            ScrollTrigger.getAll().forEach((instance) => {
                if(instance.trigger === section && instance.vars.pin) {
                    instance.kill();
                }
            });

            // Fills the viewport so the pinned background has no exposed gaps
            gsap.set(section, { minHeight: "100dvh" });

            trigger = ScrollTrigger.create({
                trigger: section,
                start: "top top",
                end: () => `+=${window.innerHeight * TIMELINE.length * 0.6}`,
                pin: true,
                anticipatePin: 1,
                invalidateOnRefresh: true,
                markers: process.env.NEXT_PUBLIC_ENV === 'development' ? true : false,
                id: "timeline",
                onUpdate: (self) => {
                    const next = Math.min(TIMELINE.length - 1, Math.floor(self.progress * TIMELINE.length));
                    setActive(next);
                },
            });

            pinTriggerRef.current = trigger;
        };

        setupPin();
        query.addEventListener("change", setupPin);

        return () => {
            query.removeEventListener("change", setupPin);
            trigger?.kill();
            trigger = null;
            pinTriggerRef.current = null;
            gsap.set(section, { clearProps: "minHeight" });
        };
    }, { 
        scope: sectionRef, 
        dependencies: [isFontLoaded] 
    });

    /** Transitions the rail, label and detail copy whenever the active milestone changes */
    useGSAP(() => {
        if(progressRef.current) {
            gsap.set(progressRef.current, { transformOrigin: "left center" });
        }

        if(!didMountRef.current) {
            didMountRef.current = true;
            return;
        }

        if(window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            if(progressRef.current) {
                gsap.set(progressRef.current, { scaleX: progress });
            }
            if(trackRef.current) {
                gsap.set(trackRef.current, { xPercent: -progress * 50 });
            }
            return;
        }

        if(progressRef.current) {
            gsap.to(progressRef.current, { 
                scaleX: progress, 
                duration: 0.6, 
                ease: "power2.inOut", 
                overwrite: "auto" 
            });
        }

        if(trackRef.current) {
            gsap.to(trackRef.current, { 
                xPercent: -progress * 50, 
                duration: 0.7, 
                ease: "power2.inOut", 
                overwrite: "auto" 
            });
        }

        gsap.fromTo("[data-tl-active-label]", { 
            y: 12,
            opacity: 0
        }, { 
            y: 0,
            opacity: 1,
            duration: 0.5,
            ease: "power2.out",
            overwrite: "auto"
        });
        gsap.fromTo("[data-tl-detail-item]", { 
            y: 16,
            opacity: 0
        }, { 
            y: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.07,
            ease: "power2.out",
            overwrite: "auto"
        });
        gsap.fromTo("[data-tl-current-icon]", { 
            scale: 0.7,
            opacity: 0
        }, 
        { 
            scale: 1,
            opacity: 1,
            duration: 0.5,
            ease: "back.out(2)",
            overwrite: "auto"
        });
    }, { 
        scope: sectionRef, 
        dependencies: [active] 
    });

    /** Scrolls the pinned section to a milestone, or switches instantly when unpinned */
    const selectMilestone = (index: number) => {
        const trigger = pinTriggerRef.current;

        if(!trigger) {
            setActive(index);
            return;
        }

        // Half a step keeps the click inside the milestone's scroll segment
        const target = trigger.start + (trigger.end - trigger.start) * ((index + 0.5) / TIMELINE.length);
        const lenis = getLenis();

        if(lenis) {
            lenis.scrollTo(target, { 
                duration: 0.8, 
                lock: true 
            });
        }
        else {
            window.scrollTo({ 
                top: target, 
                behavior: "smooth" 
            });
        }
    };

    return (
        <section
            id="day"
            ref={sectionRef}
            className="relative isolate w-full overflow-hidden bg-accent-soft py-20 sm:py-24 lg:py-28 scrollbar-none"
        >
            <div
                data-tl-panel
                className="u-container u-container--pad relative mt-12 overflow-hidden flex flex-col gap-8 lg:gap-15"
            >
                <div
                    data-tl-active-label
                    className="text-center w-50 mx-auto"
                >
                    <p className="font-display text-lg leading-tight text-foreground">{step.title}</p>
                    <p className="mt-0.5 text-2xs font-semibold tabular-nums text-muted-foreground">{step.time}</p>
                </div>

                {/* Horizontal milestone rail with the active label floating above it */}
                <div className="relative h-4 overflow-hidden">
                    {/* Oversized rail slides so the active milestone always lands at the frame centre */}
                    <div
                        data-tl-track
                        ref={trackRef}
                        className="relative h-full"
                        style={{ width: "200%" }}
                    >
                        <div className="absolute inset-x-0 top-2 h-0.5 rounded-full bg-border" />
                        <div
                            data-tl-progress
                            ref={progressRef}
                            className="absolute left-1/4 top-2 h-0.5 w-1/2 origin-left rounded-full bg-ring"
                        />
                        {TIMELINE.map((milestone, index) => {
                            const isActive = index === active;
                            return (
                                <button
                                    key={milestone.time}
                                    type="button"
                                    data-tl-node
                                    aria-label={`Show ${milestone.title} at ${milestone.time}`}
                                    aria-pressed={isActive}
                                    onClick={() => selectMilestone(index)}
                                    style={{ left: positionOf(index, TIMELINE.length) }}
                                    className={cn(
                                        "absolute inset-0 z-10 grid size-4 place-items-center rounded-full border-2 transition-colors hover:border-primary focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-cream-deep",
                                        isActive ? "border-primary bg-primary shadow-glow" : "border-ring bg-background"
                                    )}
                                >
                                    <span
                                        data-tl-node-dot
                                        className={cn("size-1.5 rounded-full bg-background", !isActive && "opacity-0")}
                                    />
                                </button>
                            );
                        })}
                    </div>
                </div>

                <div className="grid grid-cols-12 gap-10 lg:items-center max-lg:container-title">
                    <div className="h-full col-span-12 md:col-span-6 lg:container-title flex items-end">
                        <h2 className="mt-3">What Your <span className="text-primary">Dog&apos;s Day</span> Looks Like While You Work</h2>
                    </div>

                    <div className="hidden lg:block md:col-span-1"></div>

                    <div className="col-span-12 md:col-span-5">
                        <div data-tl-detail>
                            <div data-tl-detail-item className="flex items-center gap-2">
                                <span data-tl-current-icon className="grid size-7 place-items-center rounded-sm bg-accent/25 text-brand-500">
                                    <HugeiconsIcon icon={Icon} size={16} strokeWidth={2} />
                                </span>
                                <span className="text-label text-brand-500">0{active + 1} / 0{TIMELINE.length}</span>
                            </div>
                            <h3 data-tl-detail-item className="mt-4 font-display text-heading text-foreground">{step.title}</h3>
                            <p data-tl-detail-item className="mt-3 max-w-lg text-xx-small text-muted-foreground">{step.desc}</p>
                            <Link
                                data-tl-detail-item
                                href="#how-it-works"
                                onClick={(event) => handleScroll(event, "#how-it-works")}
                                className="mt-6 inline-flex items-center gap-2 whitespace-nowrap font-semibold text-ring group"
                            >
                                See How It Works
                                <HugeiconsIcon icon={ArrowRight01Icon} size={16} strokeWidth={2.2} className="group-hover:ms-1 transition-all duration-500 ease-in-out" />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default TimelineSection