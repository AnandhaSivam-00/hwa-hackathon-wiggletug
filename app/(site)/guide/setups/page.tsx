import type { Metadata } from "next";

import Care from "@/app/(site)/guide/_sections/care";
import Charge from "@/app/(site)/guide/_sections/charge";
import Customize from "@/app/(site)/guide/_sections/customize";
import Play from "@/app/(site)/guide/_sections/play";
import QuickSteps from "@/app/(site)/guide/_sections/quick-steps";
import Secure from "@/app/(site)/guide/_sections/secure";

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