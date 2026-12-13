import Image from "next/image";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface GuideStepsProps {
    id: string;
    number: string;
    title: string;
    intro: string;
    image: string;
    imageAlt: string;
    imageLabel: string;
    priority?: boolean;
    className?: string;
    stepLabel?: string;
    imageSizes?: string;
    imageFrameClassName?: string;
    figureClassName?: string;
    imageAside?: ReactNode;
    introClassName?: string;
    contentClassName?: string;
    imagePosition?: "left" | "right";
    alignItems?: "center" | "start";
    children: ReactNode;
}

const GuideSteps = ({
    id,
    number,
    title,
    intro,
    image,
    imageAlt,
    imageLabel,
    priority = false,
    className = "",
    stepLabel = `Step ${number}`,
    imageSizes = "(max-width: 1023px) 100vw, 50vw",
    imageFrameClassName = "bg-background",
    figureClassName = "",
    imageAside,
    introClassName = "mt-4 leading-7 text-muted-foreground",
    contentClassName = "",
    imagePosition = "left",
    alignItems = "center",
    children,
}: GuideStepsProps) => {
    const imageOrderClassName =
        imagePosition === "right" ? "lg:order-2" : "lg:order-1";
    const contentOrderClassName =
        imagePosition === "right" ? "lg:order-1" : "lg:order-2";
    const alignmentClassName =
        alignItems === "center" ? "items-center" : "items-start";

    return (
        <section
            id={id}
            aria-labelledby={`${id}-title`}
            className={cn(
                "scroll-mt-24 py-16 sm:py-20 lg:py-24 container-padding",
                className,
            )}
        >
            <div
                className={cn(
                    "u-container u-container--pad grid gap-10 lg:grid-cols-2 lg:gap-16",
                    alignmentClassName,
                )}
            >
                <figure className={cn(figureClassName, imageOrderClassName)}>
                    <div
                        className={cn(
                            "overflow-hidden rounded-3xl border border-border shadow-soft",
                            imageFrameClassName,
                        )}
                    >
                        <Image
                            src={image}
                            alt={imageAlt}
                            width={768}
                            height={768}
                            sizes={imageSizes}
                            priority={priority}
                            className="block aspect-square w-full object-cover"
                        />
                    </div>
                    <figcaption className="mt-3 flex items-center justify-between gap-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        <span>{imageLabel}</span>
                        <span>Image {number}</span>
                    </figcaption>
                    {imageAside}
                </figure>

                <div className={cn(contentOrderClassName, contentClassName)}>
                    <p className="text-sm font-bold uppercase tracking-widest text-brand-500">
                        {stepLabel}
                    </p>
                    <h2
                        id={`${id}-title`}
                        className="mt-3 font-display text-4xl leading-tight text-foreground sm:text-5xl"
                    >
                        {title}
                    </h2>
                    <p className={introClassName}>{intro}</p>
                    {children}
                </div>
            </div>
        </section>
    );
};

export default GuideSteps;
