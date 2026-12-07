import Link from "next/link";

const LockTroubleshooting = () => {
    return (
        <section
            aria-labelledby="lock-care-title"
            className="bg-cream py-16 sm:py-20 lg:py-24 container-padding"
        >
            <div className="u-container u-container--pad">
                <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
                    <div>
                        <p className="text-sm font-bold uppercase tracking-widest text-caramel">
                            Troubleshooting &amp; care
                        </p>
                        <h2
                            id="lock-care-title"
                            className="mt-3 font-display text-4xl leading-tight text-forest sm:text-5xl"
                        >
                            A crisp press, every time.
                        </h2>
                        <p className="mt-4 leading-7 text-forest-soft">
                            A clean screen and a steady rhythm help keep the lock simple
                            for you and reliable around curious paws.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <article className="rounded-lg border border-sand bg-white/70 p-5 sm:p-6">
                            <p className="text-xs font-bold uppercase tracking-widest text-tangerine">
                                If it didn&apos;t unlock
                            </p>
                            <p className="mt-2 leading-7 text-forest-soft">
                                A pause of more than one second between presses resets the
                                progress dots, so random paw taps never add up to three.
                                Press the Lock button three times continuously in one smooth
                                rhythm.
                            </p>
                        </article>
                        <article className="rounded-lg border border-sand bg-white/70 p-5 sm:p-6">
                            <p className="text-xs font-bold uppercase tracking-widest text-olive">
                                Before an unattended session
                            </p>
                            <p className="mt-2 leading-7 text-forest-soft">
                                Always unplug the USB-C charging cable before engaging the
                                lock and starting play.
                            </p>
                        </article>
                        <article className="rounded-lg border border-sand bg-white/70 p-5 sm:p-6">
                            <p className="text-xs font-bold uppercase tracking-widest text-caramel">
                                Keep the buttons clean
                            </p>
                            <p className="mt-2 leading-7 text-forest-soft">
                                Once a week, wipe the top OLED glass and circular silicone
                                buttons with a soft, slightly damp microfiber cloth to remove
                                drool and dust.
                            </p>
                        </article>
                    </div>
                </div>

                <div className="mt-12 flex flex-col items-start justify-between gap-5 rounded-lg bg-cream-deep p-6 sm:flex-row sm:items-center sm:p-8">
                    <div>
                        <p className="font-display text-2xl text-forest">
                            Need the full setup walkthrough?
                        </p>
                        <p className="mt-1 text-sm leading-6 text-forest-soft">
                            See how to charge, mount, and customize your WiggleTug.
                        </p>
                    </div>
                    <Link
                        href="/guide/setups"
                        className="inline-flex min-h-11 items-center justify-center rounded-md bg-forest px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-olive focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
                    >
                        Setup &amp; Suction Guide
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default LockTroubleshooting;
