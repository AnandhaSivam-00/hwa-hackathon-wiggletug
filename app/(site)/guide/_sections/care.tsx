import Link from "next/link";

import ListItem from "@/app/(site)/_components/list-item";

const Care = () => {
    return (
        <section
            aria-labelledby="care-title"
            className="bg-background py-16 sm:py-20 lg:py-24 container-padding"
        >
            <div className="u-container u-container--pad">
                <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
                    <div>
                        <p className="text-sm font-bold uppercase tracking-widest text-caramel">
                            After play · keep it grippy
                        </p>
                        <h2 id="care-title" className="mt-3 font-display text-4xl leading-tight text-foreground sm:text-5xl">
                            Good play starts with good care.
                        </h2>
                        <p className="mt-4 leading-7 text-muted-foreground">
                            A few small checks help keep every play session secure,
                            smooth, and ready for next time.
                        </p>
                    </div>
                    <ol className="space-y-4">
                        <ListItem
                            number="01 · Release before lifting"
                            className="flex-col gap-0 rounded-lg border border-border bg-card/70 p-5 sm:p-6"
                            markerClassName="block h-auto w-auto rounded-none bg-transparent p-0 text-xs font-bold uppercase tracking-widest text-primary"
                            contentClassName="mt-2 leading-7 text-muted-foreground"
                        >
                            <p>Never yank the unit off the floor. Flip all four orange
                            levers UP first to break the vacuum seal, then lift
                            WiggleTug gently.</p>
                        </ListItem>
                        <ListItem
                            number="02 · Refresh the suction cups"
                            className="flex-col gap-0 rounded-lg border border-border bg-card/70 p-5 sm:p-6"
                            markerClassName="block h-auto w-auto rounded-none bg-transparent p-0 text-xs font-bold uppercase tracking-widest text-ring"
                            contentClassName="mt-2 leading-7 text-muted-foreground"
                        >
                            <p>Every 1-2 weeks, rinse the underside black rubber pads with
                            lukewarm water and mild soap. Let them air-dry completely;
                            avoid fuzzy towels that leave lint.</p>
                        </ListItem>
                        <ListItem
                            number="03 · Check for wear"
                            className="flex-col gap-0 rounded-lg border border-border bg-card/70 p-5 sm:p-6"
                            markerClassName="block h-auto w-auto rounded-none bg-transparent p-0 text-xs font-bold uppercase tracking-widest text-caramel"
                            contentClassName="mt-2 leading-7 text-muted-foreground"
                        >
                            <p>Once a week, inspect the braided rope, cylindrical sleeves,
                            and chew attachments for heavy wear. Swap in fresh modular
                            toys whenever needed.</p>
                        </ListItem>
                    </ol>
                </div>

                <div className="mt-12 flex flex-col items-start justify-between gap-5 rounded-lg bg-accent-soft p-6 sm:flex-row sm:items-center sm:p-8">
                    <div>
                        <p className="font-display text-2xl text-foreground">
                            All set for happy play?
                        </p>
                        <p className="mt-1 text-sm leading-6 text-muted-foreground">
                            Take another look at safe solo play and common questions.
                        </p>
                    </div>
                    <Link
                        href="/safety-faq"
                        className="inline-flex min-h-11 items-center justify-center rounded-md bg-foreground px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-ring focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
                    >
                        Safety &amp; FAQ
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default Care;