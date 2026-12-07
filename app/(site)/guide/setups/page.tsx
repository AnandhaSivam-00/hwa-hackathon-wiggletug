import type { Metadata } from "next";

import Care from "@/app/(site)/guide/_sections/Care";
import Charge from "@/app/(site)/guide/_sections/Charge";
import Customize from "@/app/(site)/guide/_sections/Customize";
import Play from "@/app/(site)/guide/_sections/Play";
import QuickSteps from "@/app/(site)/guide/_sections/QuickSteps";
import Secure from "@/app/(site)/guide/_sections/Secure";

export const metadata: Metadata = {
    title: "WiggleTug Setup Guide",
    description: "Set up your WiggleTug in under 3 minutes with charging, suction mounting, rope customization, and safe-play instructions.",
};

export default function SetupsPage() {
    return (
        <div className="relative">
            <QuickSteps />
            <Charge />
            <Secure />
            <Customize />
            <Play />
            <Care />
        </div>
    );
}