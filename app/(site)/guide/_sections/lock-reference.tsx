import { LOCK_STATES } from "@/data/setups";

const LockReference = () => {
    return (
        <section
            aria-labelledby="lock-reference-title"
            className="bg-graphite-deep py-16 text-background sm:py-20 lg:py-24 container-padding"
        >
            <div className="u-container u-container--pad">
                <div className="max-w-2xl">
                    <p className="text-sm font-bold uppercase tracking-widest text-moss">
                        Read the OLED at a glance
                    </p>
                    <h2
                        id="lock-reference-title"
                        className="mt-3 font-display text-4xl leading-tight text-background sm:text-5xl"
                    >
                        Lock status, decoded.
                    </h2>
                    <p className="mt-4 leading-7 text-background/75">
                        The padlock icon and progress dots tell you exactly what the
                        controls are doing.
                    </p>
                </div>

                <dl className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    {LOCK_STATES.map((item) => (
                        <div
                            key={item.state}
                            className="rounded-lg border border-white/10 bg-white/5 p-5"
                        >
                            <dt className={`font-display text-2xl ${item.className}`}>
                                {item.state}
                            </dt>
                            <dd className="mt-4 border-t border-white/10 pt-4">
                                <p className="text-xs font-bold uppercase tracking-wider text-background/50">
                                    OLED indicator
                                </p>
                                <p className="mt-1 text-sm leading-6 text-background">
                                    {item.indicator}
                                </p>
                            </dd>
                            <dd className="mt-4">
                                <p className="text-xs font-bold uppercase tracking-wider text-background/50">
                                    Button response
                                </p>
                                <p className="mt-1 text-sm leading-6 text-background/75">
                                    {item.response}
                                </p>
                            </dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    );
};

export default LockReference;
