import ListItem from "@/app/(site)/_components/list-item";
import { CONTROLS } from "@/data/setups";

/** Step 04: set timer, spring, speed, and the paw lock. */
const Play = () => {
    return (
        <section
            id="play"
            aria-labelledby="play-title"
            className="scroll-mt-24 bg-graphite-deep py-16 text-background sm:py-20 lg:py-24 container-padding"
        >
            <div className="u-container u-container--pad">
                <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
                    <div>
                        <p className="text-sm font-bold uppercase tracking-widest text-moss">
                            Step 04 · find your rhythm
                        </p>
                        <h2 id="play-title" className="mt-3 font-display text-4xl leading-tight text-background sm:text-5xl">
                            Set the mood. Then let them play.
                        </h2>
                        <p className="mt-5 leading-7 text-background/75">
                            Five tactile silicone buttons below the OLED display put you
                            in control of your dog&apos;s play session.
                        </p>
                        <div className="mt-8 rounded-lg border border-white/10 bg-white/5 p-5 sm:p-6">
                            <p className="text-xs font-bold uppercase tracking-widest text-accent">
                                Paw-proof guard
                            </p>
                            <p className="mt-2 leading-7 text-background/80">
                                Once your schedule is set, press <strong className="text-white">Lock</strong>{" "}
                                to lock the OLED screen and all buttons. To regain control,
                                press the Lock button <strong className="text-white">three times continuously</strong>.
                            </p>
                        </div>
                    </div>

                    <ol className="grid gap-3 sm:grid-cols-2">
                        {CONTROLS.map((control, index) => (
                            <ListItem
                                key={control.name}
                                number={index + 1}
                                className={`flex flex-wrap items-center gap-x-3 gap-y-4 rounded-lg border border-white/10 bg-white/5 p-5 sm:p-6 ${
                                    index === CONTROLS.length - 1
                                        ? "sm:col-span-2"
                                        : ""
                                }`}
                                markerClassName="size-9 bg-primary/15 font-display text-xl text-primary"
                                contentClassName="contents"
                            >
                                <h3 className="font-display text-2xl text-background mt-0.5">
                                    {control.name}
                                </h3>
                                {control.name === "Spring" && (
                                    <span className="ml-auto rounded-sm bg-moss/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-moss">
                                        On / Off
                                    </span>
                                )}
                                <p className="basis-full text-sm leading-6 text-background/75">
                                    {control.description}
                                </p>
                            </ListItem>
                        ))}
                    </ol>
                </div>
                <p className="mt-10 border-t border-white/10 pt-5 text-sm text-background/55">
                    First time playing? Start on the lowest speed and stay nearby as your
                    dog gets to know WiggleTug.
                </p>
            </div>
        </section>
    );
};

export default Play;