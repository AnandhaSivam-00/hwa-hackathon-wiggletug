import type { Metadata } from "next";

import LockIntro from "@/app/(site)/guide/_sections/lock-intro";
import LockReference from "@/app/(site)/guide/_sections/lock-reference";
import LockSteps from "@/app/(site)/guide/_sections/lock-steps";
import LockTroubleshooting from "@/app/(site)/guide/_sections/lock-troubleshooting";

export const metadata: Metadata = {
    title: "Triple-Press Lock Manual",
    description:
        "Learn how to lock, unlock, and troubleshoot WiggleTug's paw-proof OLED and button guard.",
};

export default function LockManualPage() {
    return (
        <div className="relative">
            <LockIntro />
            <LockSteps />
            <LockReference />
            <LockTroubleshooting />
        </div>
    );
}