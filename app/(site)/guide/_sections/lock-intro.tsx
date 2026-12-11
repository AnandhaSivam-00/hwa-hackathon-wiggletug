import { HugeiconsIcon } from "@hugeicons/react";
import { LockedIcon } from "@hugeicons/core-free-icons";

import QuickStepsCard from "@/app/(site)/_components/quicksteps-card";
import ZigZagDivider from "@/app/(site)/_components/zigzag-divider";
import { LOCK_STEPS } from "@/data/setups";

const LockIntro = () => {
    return (
        <section className="relative bg-background pb-16 pt-32 sm:pb-20 sm:pt-40 lg:pb-24 lg:pt-44 container-padding">
            <div className="u-container u-container--pad">
                <div className="grid items-end gap-10 lg:grid-cols-2 lg:gap-16">
                    <div>
                        <h1 className="mt-6 max-w-4xl font-display text-5xl leading-tight text-foreground sm:text-6xl lg:text-7xl">
                            Lock in the fun.{" "}
                            <span className="text-primary">Not the human.</span>
                        </h1>
                        <p className="mt-6 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
                            Curious dogs love nudging glowing screens and stepping on the
                            motor housing mid-tug. Triple-Press Lock freezes the OLED display
                            and all five top silicone buttons, keeping your scheduled play
                            uninterrupted and unlocking effortless for you.
                        </p>
                    </div>

                    <QuickStepsCard
                        cardTitle="The lock, at a glance"
                        data={LOCK_STEPS}
                        infoComponent={
                            <div className="mt-5 flex items-center gap-4 rounded-md bg-graphite-deep p-5 text-background">
                                <span className="grid size-12 shrink-0 place-items-center rounded-md bg-white/10">
                                    <HugeiconsIcon 
                                        icon={LockedIcon} 
                                        size={28} 
                                        strokeWidth={1.5} 
                                    />
                                </span>
                                <p className="text-sm leading-6 text-background/80">
                                    <strong className="text-white">One press</strong> to lock.{" "}
                                    <strong className="text-white">Three continuous presses</strong>{" "}
                                    to unlock.
                                </p>
                            </div>
                        }
                    />
                </div>
                
                <ZigZagDivider />
            </div>
        </section>
    );
};

export default LockIntro;
