import {
    Leaf01Icon,
    Shield01Icon,
    TimeScheduleIcon,
} from "@hugeicons/core-free-icons";

/** Solo-play safety points shown beside the FAQ. */
export const SAFETY = [
    {
        icon: Shield01Icon,
        title: "Triple-press paw lock",
        desc: "Blocks accidental button presses from curious paws.",
    },
    {
        icon: Leaf01Icon,
        title: "BPA-free & washable",
        desc: "Food-grade attachments and machine-washable cotton rope.",
    },
    {
        icon: TimeScheduleIcon,
        title: "Auto rest breaks",
        desc: "Auto-Day pacing prevents overstimulation while you work.",
    },
] as const;

/** Owner questions for the safety and FAQ page. */
export const FAQS = [
    {
        q: "Will the suction cups hold against a strong puller?",
        a: "Each military-grade cup is rated to a 40 kg static hold on clean, smooth surfaces. Flip the four orange levers down and the trapezoid base stays planted through intense tug sessions. For the strongest pullers, choose the Heavy Power Tugger tier and mount on tile, sealed hardwood, or a smooth wall.",
    },
    {
        q: "Is it safe to leave my dog alone with WiggleTug?",
        a: "WiggleTug is designed for solo play: the Auto-Day timer paces sessions with rest breaks, the triple-press paw lock blocks accidental button presses, and attachments clip into locking sleeves with no small detachable parts. We recommend one supervised introduction session so your dog learns the rope comes from the bay, not the housing.",
    },
    {
        q: "What if my dog is an aggressive chewer?",
        a: "The braided cotton rope is machine-washable and the reinforced coil on the Heavy Power Tugger tier is built for 25 kg+ breeds. Chew attachments are consumables by design - swap in the Extra Chew Pack whenever the mint bone or ribbed ball shows heavy wear.",
    },
    {
        q: "How long does the battery last?",
        a: "A typical Auto-Day schedule runs 2–3 days per charge. Top up with any standard USB-C phone charger (5V/2A) - a full charge takes about 3 hours, and the OLED shows live battery status.",
    },
    {
        q: "Can I use it on carpet?",
        a: "Suction cups need a smooth, non-porous surface, so carpet alone won't hold. Use the included wall-mount pads on a smooth wall or window, or place the unit on a tile or hardwood zone. The Replacement Suction Cup 4-Pack includes both floor and wall mounts.",
    },
    {
        q: "What's the return policy?",
        a: "Every WiggleTug ships free with a 30-day “Happy Dog” guarantee - if your dog doesn't love it, send it back for a full refund, no questions asked. The motor and spring carry a 1-year warranty.",
    },
];