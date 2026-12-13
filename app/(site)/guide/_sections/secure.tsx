import GuideSteps from "@/app/(site)/_components/guide-steps";
import ListItem from "@/app/(site)/_components/list-item";
import { SURFACES } from "@/data/setups";

/** Step 02: lock the suction cups and check the surface. */
const Secure = () => {
    return (
        <GuideSteps
            id="secure"
            number="02"
            stepLabel="Step 02 · make it stay put"
            title="Four cups. One solid seal."
            intro="WiggleTug uses four military-grade manual suction cups, engineered for heavy pulling, tugging, and sudden sideways pressure on a floor or smooth wall."
            image="/images/setup/suction-cup-handling.webp"
            imageAlt="WiggleTug held firmly while an orange suction-cup lever is operated"
            imageLabel="Press, then lock"
            imageSizes="(max-width: 1023px) 100vw, 45vw"
            className="bg-accent-soft"
            alignItems="start"
            imageAside={
                <div className="mt-8 rounded-2xl bg-foreground p-6 text-background sm:p-8">
                    <p className="text-xs font-bold uppercase tracking-widest text-moss">
                        Don&apos;t skip this
                    </p>
                    <h3 className="mt-2 font-display text-3xl leading-tight">
                        The 5-second tug test
                    </h3>
                    <p className="mt-3 leading-7 text-background/80">
                        Give the braided rope two firm pulls in different
                        directions. The base should stay completely planted with{" "}
                        <strong className="text-white">zero lift</strong> before
                        introducing your dog.
                    </p>
                </div>
            }
        >
            <ol className="mt-7 space-y-4">
                <ListItem
                    number={1}
                    className="flex items-center gap-4"
                    markerClassName="bg-secondary"
                    contentClassName="leading-6 text-muted-foreground"
                >
                    <p><strong className="text-foreground">Pick a clear play zone.</strong>{" "}
                    Leave 1.5 to 2.5 meters of open space in front of the
                    right-side rectangular spring bay so the rope can sweep
                    without hitting furniture legs.</p>
                </ListItem>
                <ListItem
                    number={2}
                    className="flex items-center gap-4"
                    markerClassName="bg-secondary"
                    contentClassName="leading-6 text-muted-foreground"
                >
                    <p><strong className="text-foreground">Clean and dry the surface.</strong>{" "}
                    Wipe away dust, pet hair, and oil with a damp cloth, then
                    dry completely. Dust breaks an airtight vacuum seal.</p>
                </ListItem>
                <ListItem
                    number={3}
                    className="flex items-center gap-4"
                    markerClassName="bg-secondary"
                    contentClassName="leading-6 text-muted-foreground"
                >
                    <p><strong className="text-foreground">Unlock all four levers.</strong>{" "}
                    Flip the vibrant orange levers UP to the open position
                    before placing the unit down.</p>
                </ListItem>
                <ListItem
                    number={4}
                    className="flex items-center gap-4"
                    markerClassName="bg-secondary"
                    contentClassName="leading-6 text-muted-foreground"
                >
                    <p><strong className="text-foreground">Press firmly, then lock.</strong>{" "}
                    Place WiggleTug flat, keeping the rubber rims off tile
                    grout lines. Press down on the top housing and flip all
                    four orange levers DOWN until each clicks flat.</p>
                </ListItem>
            </ol>

            <div className="mt-10">
                <div className="flex flex-wrap items-end justify-between gap-3 border-b border-border pb-4">
                    <div>
                        <p className="text-xs font-bold uppercase tracking-widest text-brand-500">
                            Know your surface
                        </p>
                        <h3 className="mt-1 font-display text-2xl text-foreground">
                            Where to stick it
                        </h3>
                    </div>
                    <span className="rounded-sm bg-ring/10 px-3 py-1 text-xs font-bold text-ring">
                        4 suction cups
                    </span>
                </div>
                <ul className="divide-y divide-border/80">
                    {SURFACES.map((surface) => (
                        <li
                            key={surface.type}
                            className="grid gap-2 py-4 sm:grid-cols-2 sm:gap-5"
                        >
                            <div>
                                <h4 className="font-semibold text-foreground">
                                    {surface.type}
                                </h4>
                                <p
                                    className={`mt-1 text-xs font-bold uppercase tracking-wide ${surface.performance.startsWith("Not")
                                            ? "text-destructive"
                                            : "text-ring"
                                        }`}
                                >
                                    {surface.performance}
                                </p>
                            </div>
                            <p className="text-sm leading-6 text-muted-foreground">
                                {surface.tip}
                            </p>
                        </li>
                    ))}
                </ul>
            </div>
        </GuideSteps>
    );
};

export default Secure;