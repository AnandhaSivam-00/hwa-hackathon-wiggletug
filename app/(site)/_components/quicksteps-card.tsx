'use client'

import { ReactNode } from 'react';
import sanitizeHtml from 'sanitize-html';

import { QuickStepsCardType } from '@/lib/types';

import useScroll from '@/lib/hooks/use-scroll';
import { Button } from '../../_components/ui/button';

interface QuickStepsCardProps {
    className?: string;
    cardTitle: string;
    footerNote?: string;
    data: QuickStepsCardType;
    infoComponent?: ReactNode;
}

const QuickStepsCard = ({
    className,
    cardTitle,
    footerNote,
    data,
    infoComponent
}: QuickStepsCardProps) => {
    const { handleScroll } = useScroll();

    return (
        <aside className={`rounded-lg border border-border bg-card/70 p-6 shadow-soft sm:p-8 ${className ? className : ""}`}>
            <p className="text-xs font-bold uppercase tracking-widest text-brand-500">{cardTitle}</p>
            {infoComponent && (
                infoComponent
            )}
            <nav aria-label="quick links" className="mt-5">
                <ol className="grid grid-cols-2 gap-3">
                    {data.map((step) => (
                        <li key={step.number}>
                            <Button
                                variant="ghost"
                                className="group flex min-h-14 w-full! items-center gap-3 rounded-md border border-border/80 bg-background/70 px-3 py-3 transition-colors hover:border-ring/40 hover:bg-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                                onClick={(e) => handleScroll(e, step.href)}
                            >
                                <span className="font-display text-xl text-primary">
                                    {step.number}
                                </span>
                                <span className="text-sm font-semibold text-foreground">
                                    {step.label}
                                </span>
                            </Button>
                        </li>
                    ))}
                </ol>
            </nav>
            {footerNote && (
                <p 
                    className="mt-5 border-t border-border pt-4 text-sm leading-6 text-muted-foreground"
                    dangerouslySetInnerHTML={{ __html: sanitizeHtml(footerNote, {
                        allowedTags: ["br", "strong", "b", "div", "i"]
                    }) }}
                >
                </p>
            )}
        </aside>
    )
}

export default QuickStepsCard