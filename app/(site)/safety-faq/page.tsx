'use client'

import { FAQS, SAFETY } from "@/data/query"
import { HugeiconsIcon } from "@hugeicons/react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../../_components/ui/accordion"

export default function SafetyFaqPage() {
    return (
        <section 
            id="safety-faq" 
            className="container-hd relative flex min-dvh w-full flex-col justify-center overflow-hidden bg-background py-20 sm:py-24 lg:py-28py-20 lg:py-28"
        >
            <div className="u-container u-container--pad grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
                <h2 className="mt-3 font-display text-[32px] leading-[1.15] text-foreground sm:text-4xl lg:text-[42px]">
                    Safe Solo Play, <span className="text-primary">Zero Worries</span>
                </h2>
                <p className="mt-4 max-w-md text-[15px] leading-[1.7] text-muted-foreground">
                    Every engineering decision starts with one question: is it safe for a
                    dog home alone? Here&apos;s how WiggleTug earns your trust - and the
                    answers owners ask most.
                </p>
                <ul className="mt-8 space-y-5">
                    {SAFETY.map((s) => (
                        <li key={s.title} className="flex items-start gap-3.5">
                            <span className="grid size-11 shrink-0 place-items-center rounded-md bg-ring/12 text-ring">
                                <HugeiconsIcon icon={s.icon} size={21} strokeWidth={1.9} />
                            </span>
                            <div>
                                <p className="text-[15px] font-bold text-foreground">{s.title}</p>
                                <p className="mt-0.5 text-sm text-muted-foreground">{s.desc}</p>
                            </div>
                        </li>
                    ))}
                </ul>

                <div className="rounded-[18px] border border-border bg-card/50 backdrop-blur-md px-6 shadow-soft sm:px-8">
                    <Accordion type="single" collapsible defaultValue="item-0">
                        {FAQS.map((f, i) => (
                            <AccordionItem key={i} value={`item-${i}`}>
                                <AccordionTrigger>{f.q}</AccordionTrigger>
                                <AccordionContent className="text-[14px] leading-[1.7] text-muted-foreground">
                                    {f.a}
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </div>
            </div>
        </section>
    )
}