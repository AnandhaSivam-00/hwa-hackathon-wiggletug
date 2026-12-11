import { ZigZagLineAnimated } from "@/app/_assets/illustrations";
import QuickStepsCard from "@/app/(site)/_components/quicksteps-card";
import ZigZagDivider from "@/app/(site)/_components/zigzag-divider";
import { STEPS } from "@/data/setups";

/** Opening of the setup guide, with jump links to the four steps. */
const QuickSteps = () => {
    return (
        <section className="relative bg-background pb-16 pt-32 sm:pb-20 sm:pt-40 lg:pb-24 lg:pt-44 container-padding">
            <div className="u-container u-container--pad">
                <div className="grid items-end gap-10 lg:grid-cols-2 lg:gap-16">
                    <div>
                        <ZigZagLineAnimated />
                        <h1 className="mt-6 max-w-4xl font-display text-5xl leading-tight text-foreground sm:text-6xl lg:text-7xl">
                            Ready, set, <span className="text-primary">wiggle.</span>
                        </h1>
                        <p className="mt-6 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
                            Set up your WiggleTug so your dog can enjoy hours of safe,
                            uninterrupted zig-zag chase and tug-of-war play.
                        </p>
                    </div>

                    <QuickStepsCard
                        footerNote="One full charge powers <strong className='text-foreground'>2-3 days</strong> of scheduled play cycles."
                        cardTitle="Four quick steps"
                        data={STEPS}
                    />
                </div>

                <ZigZagDivider />
            </div>
        </section>
    );
};

export default QuickSteps;