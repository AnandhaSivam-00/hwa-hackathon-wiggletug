import sanitizeHtml from 'sanitize-html';
import { QuickStepsCardType } from '@/lib/types';
import { ReactNode } from 'react';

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
    return (
        <aside className={`rounded-lg border border-sand bg-white/70 p-6 shadow-soft sm:p-8 ${className ? className : ""}`}>
            <p className="text-xs font-bold uppercase tracking-widest text-caramel">{cardTitle}</p>
            {infoComponent && (
                infoComponent
            )}
            <nav aria-label="quick links" className="mt-5">
                <ol className="grid grid-cols-2 gap-3">
                    {data.map((step) => (
                        <li key={step.number}>
                            <a
                                href={step.href}
                                className="group flex min-h-14 items-center gap-3 rounded-md border border-sand/80 bg-cream/70 px-3 py-3 transition-colors hover:border-olive/40 hover:bg-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive"
                            >
                                <span className="font-display text-xl text-tangerine">
                                    {step.number}
                                </span>
                                <span className="text-sm font-semibold text-forest">
                                    {step.label}
                                </span>
                            </a>
                        </li>
                    ))}
                </ol>
            </nav>
            {footerNote && (
                <p 
                    className="mt-5 border-t border-sand pt-4 text-sm leading-6 text-forest-soft"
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