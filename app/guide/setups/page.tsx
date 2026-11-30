import type { Metadata } from "next";

import Care from "@/app/guide/_sections/Care";
import Charge from "@/app/guide/_sections/Charge";
import Customize from "@/app/guide/_sections/Customize";
import Play from "@/app/guide/_sections/Play";
import QuickSteps from "@/app/guide/_sections/QuickSteps";
import Secure from "@/app/guide/_sections/Secure";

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