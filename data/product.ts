import type { BtnId } from "@/lib/types";
import {
    AlarmClockIcon,
    ArrowExpand01Icon,
    BatteryCharging01Icon,
    DashboardSpeed01Icon,
    LockKeyholeIcon,
    Magnet01Icon,
    PowerIcon,
    PuzzleIcon,
    SpiralsIcon,
} from "@hugeicons/core-free-icons";

export const BASE_PRICE = 6500;
export const FREE_EXPRESS_THRESHOLD = 7500;
export const EXPRESS_FEE = 450;
export const PROMO_CODES: Record<string, number> = {
    GOODBOY10: 0.1,
    HAPPY10: 0.1,
};

export type StrengthId = "standard" | "heavy";
export type RopeId = "apartment" | "extended";
export type AddonId = "chew-pack" | "rope-kit" | "suction-pack";

export const STRENGTH_OPTIONS: {
    id: StrengthId;
    name: string;
    badge?: string;
    weight: string;
    spring: string;
    delta: number;
}[] = [
    {
        id: "standard",
        name: "Standard Tugger",
        badge: "Most Popular",
        weight: "Under 25 kg · Small & medium breeds",
        spring: "Balanced medium coil",
        delta: 0,
    },
    {
        id: "heavy",
        name: "Heavy Power Tugger",
        weight: "25 kg+ · Large / strong breeds",
        spring: "High-tensile reinforced coil",
        delta: 750,
    },
];

export const ROPE_OPTIONS: {
    id: RopeId;
    name: string;
    detail: string;
    delta: number;
}[] = [
    {
        id: "apartment",
        name: "Apartment Standard",
        detail: "1.2 m braided safety rope",
        delta: 0,
    },
    {
        id: "extended",
        name: "Living Room Extended",
        detail: "2.0 m rope + extension coupler sleeve",
        delta: 600,
    },
];

export const ADDONS: {
    id: AddonId;
    name: string;
    detail: string;
    price: number;
    image: string;
}[] = [
    {
        id: "chew-pack",
        name: "Extra Chew Pack",
        detail: "Mint Dental Bone + Ribbed Orange Ball",
        price: 900,
        image: "/images/addon-chew.jpg",
    },
    {
        id: "rope-kit",
        name: "Rope Extension Kit",
        detail: "+1.0 m braided rope + connector sleeve",
        price: 700,
        image: "/images/addon-rope.jpg",
    },
    {
        id: "suction-pack",
        name: "Suction Cup 4-Pack",
        detail: "Replacement floor & wall mounts",
        price: 800,
        image: "/images/addon-suction.jpg",
    },
];

export const CORE_IMAGE = "/images/gallery-studio.jpg";

export const PRODUCTS = [
    {
        id: "wiggletug-core",
        name: "WiggleTug",
        detail: "Motorized zig-zag chase with a smart spring tug.",
        image: "/images/card-spring.jpg",
        alt: "WiggleTug motor unit with braided rope and spring attachment",
        price: BASE_PRICE,
        isAttachement: false
    },
    {
        id: "mint-dental-bone",
        name: "Mint Dental Chew Bone",
        detail: "Textured rubber bone that clips into any rope sleeve for gum-friendly chewing.",
        image: "/images/att-mint-bone.jpg",
        alt: "Textured mint-teal rubber chew bone with braided attachment cord",
        price: 499,
        isAttachement: true
    },
    {
        id: "ribbed-orange-ball",
        name: "Ribbed Tug Ball",
        detail: "High-grip grooved rubber ball built for intense solo tug-of-war sessions.",
        image: "/images/att-orange-ball.jpg",
        alt: "Ribbed vibrant orange rubber chew ball attachment for WiggleTug rope",
        price: 449,
        isAttachement: true
    },
    {
        id: "rope-extension-kit",
        name: "1m Rope Extension Kit",
        detail: "Adds an extra meter of braided cotton safety rope with a locking extender sleeve.",
        image: "/images/addon-rope.jpg",
        alt: "Braided cream and orange extension rope with charcoal cylindrical coupler sleeve",
        price: 699,
        isAttachement: true
    },
    {
        id: "coupler-sleeve-3pack",
        name: "Modular Sleeve Pack (Set of 3)",
        detail: "Extra slide-on cylindrical rubber sleeves to mount multiple chew toys along your rope.",
        image: "/images/att-sleeve-pack.jpg",
        alt: "Three matte charcoal cylindrical rubber rope coupler sleeves",
        price: 399,
        isAttachement: true
    },
    {
        id: "knotted-tug-tail",
        name: "Heavy Knotted Rope End",
        detail: "Replacement frayed-knot end piece that whips side-to-side during fast zig-zag sweeps.",
        image: "/images/att-knotted-tail.jpg",
        alt: "Thick knotted cream and orange braided cotton tug tail attachment",
        price: 349,
        isAttachement: true
    },
    {
        id: "treat-tug-pod",
        name: "Treat-Stuffed Tug Pod",
        detail: "Hollow natural-rubber pod that drops kibble as your dog tugs and shakes the rope.",
        image: "/images/att-treat-pod.jpg",
        alt: "Hollow treat-dispensing rubber pod attached to a braided cotton rope",
        price: 599,
        isAttachement: true
    },
    {
        id: "crinkle-prey-strip",
        name: "Crinkle Prey Ribbon",
        detail: "Reinforced ripstop fabric tail with safe crinkle paper inside to spark chase instincts.",
        image: "/images/att-crinkle-tail.jpg",
        alt: "Durable ripstop crinkle prey ribbon attachment clipped onto a rope sleeve",
        price: 449,
        isAttachement: true
    },
    {
        id: "squeak-prey-pod",
        name: "Bite-Activated Squeaker Pod",
        detail: "Reinforced rubber sound toy with an internal dual-tone squeaker that triggers on every bite and tug.",
        image: "/images/att-squeaker-pod.jpg",
        alt: "Durable rubber squeaker sound toy attached to a braided WiggleTug rope sleeve",
        price: 549,
        isAttachement: true
    },
    {
        id: "chime-rattle-ball",
        name: "Motion Chime Rattle Ball",
        detail: "Tough hollow tug ball with a sealed steel chime core that rattles during zig-zag sweeps to keep dogs curious.",
        image: "/images/att-chime-ball.jpg",
        alt: "Textured rattle sound ball attachment with internal chime core on braided rope",
        price: 499,
        isAttachement: true
    },
    {
        id: "suction-cup-4pack",
        name: "Military-Grade Suction Cups (4-Pack)",
        detail: "Replacement floor and wall vacuum suction pads with manual orange flip-lock levers.",
        image: "/images/addon-suction.jpg",
        alt: "Set of four heavy-duty black rubber suction cups with orange locking levers",
        price: 899,
        isAttachement: false
    },
    {
        id: "heavy-spring-coil",
        name: "Heavy-Tugger Spring Coil",
        detail: "High-tensile brushed steel replacement spring rated for strong breeds over 25 kg.",
        image: "/images/acc-heavy-spring.jpg",
        alt: "Brushed steel heavy-duty replacement tug coil spring",
        price: 799,
        isAttachement: false
    },
    {
        id: "wiggletug-battery-pack",
        name: "WiggleTug Li-Ion Battery Pack (5000mAh)",
        detail: "3.7V 5000mAh (18.5Wh) rechargeable lithium-ion replacement battery with overcharge protection and 2-3 days runtime per charge.",
        image: "/images/acc-battery-pack.jpg",
        alt: "Matte charcoal 3.7V 5000mAh rechargeable lithium-ion battery pack for WiggleTug",
        price: 1299,
        isAttachement: false
    }
] as const;

/** Formats a rupee amount for the storefront. */
export const formatPrice = (value: number) => `₹${value.toLocaleString("en-IN")}`;

/**
 * Price of the configured core unit before add-ons.
 * @param strength Selected tugger tier
 * @param rope Selected rope length
 * @returns Core price in rupees
 */
export function corePrice(strength: StrengthId, rope: RopeId): number {
    return (
        BASE_PRICE +
        (STRENGTH_OPTIONS.find((s) => s.id === strength)?.delta ?? 0) +
        (ROPE_OPTIONS.find((r) => r.id === rope)?.delta ?? 0)
    );
}

export const strengthName = (id: StrengthId) =>
    STRENGTH_OPTIONS.find((s) => s.id === id)?.name ?? id;
export const ropeName = (id: RopeId) =>
    ROPE_OPTIONS.find((r) => r.id === id)?.name ?? id;
export const addonById = (id: AddonId) => ADDONS.find((a) => a.id === id)!;

export const GALLERY = [
    {
        src: "/images/gallery-studio.jpg",
        label: "Multi-Angle Engineering Showcase",
        alt: "WiggleTug Core full kit - motor unit, spring, zig-zag rope, mint bone and ribbed ball",
    },
    {
        src: "/images/gallery-top.jpg",
        label: "Top-Down Control Panel & Box-Shaped Spring Bay",
        alt: "Top-down view of the OLED control panel, five tactile buttons and wide spring bay",
    },
    {
        src: "/images/gallery-side.jpg",
        label: "Side Profile & Manual Flip-Lock Suction Cups",
        alt: "Side profile of the trapezoid base with orange flip-lock suction levers",
    },
    {
        src: "/images/gallery-attachments.jpg",
        label: "Modular Sleeves, Chew Bone, Ball & Extension Coupler",
        alt: "Flat lay of rope sleeves, mint chew bone, ribbed orange ball and extension rope",
    },
];

export type WhyIcon = "wave" | "spring" | "timer";
export type WhyIllustrationId = "zigzag" | "spring" | "rhythm";

export const WHY_CARDS: {
    icon: WhyIcon;
    title: string;
    body: string;
    illustration: WhyIllustrationId;
}[] = [
    {
        icon: "wave",
        title: "Prey-Like Zig-Zag Motion",
        body: "Instead of rolling aimlessly into walls, the wide box-shaped sweep bay oscillates the braided rope side-to-side like a real human handler.",
        illustration: "zigzag",
    },
    {
        icon: "spring",
        title: "Smart Toggleable Spring Tug",
        body: "Turn Spring Mode ON for live expand-and-contract tug-of-war resistance, or toggle it OFF for pure chase and chew sessions.",
        illustration: "spring",
    },
    {
        icon: "timer",
        title: "All-Day Enrichment Pacing",
        body: "The Auto-Day timer alternates gentle play with calm rest breaks across your 8-hour workday - engaged, never overstimulated.",
        illustration: "rhythm",
    },
];

export const HARDWARE = [
    {
        icon: "suction",
        title: "Military-Grade Manual Suction Cups",
        body: "4 corner bases with flip-lock levers grip tile, hardwood, or smooth walls against intense pulling.",
        stat: "40 kg hold per cup",
    },
    {
        icon: "bay",
        title: "Wide Box-Shaped Sweep Bay",
        body: "Generous rectangular exit channel allows wide left-to-right spring and rope travel without pinching.",
        stat: "22 cm wide channel",
    },
    {
        icon: "battery",
        title: "2-3 Day Battery + USB-C",
        body: "No disposable batteries - recharge with any standard phone charger.",
        stat: "USB-C 5V / 2A",
    },
    {
        icon: "modular",
        title: "Modular Sleeve & Extender System",
        body: "Slide cylindrical sleeves onto the rope to clip in chew bones, ribbed balls, or link a second rope for larger rooms.",
        stat: "3 sleeves included",
    },
];

export const TIMELINE = [
    {
        time: "9:00 AM",
        title: "Morning Chase",
        desc: "Gentle zig-zag tease wakes your dog for a 10-minute chase session.",
        icon: "sun",
    },
    {
        time: "11:30 AM",
        title: "Midday Tug-of-War",
        desc: "Spring mode engages - your dog bites the ribbed ball and tugs against realistic resistance.",
        icon: "spring",
    },
    {
        time: "2:30 PM",
        title: "Afternoon Nap",
        desc: "WiggleTug automatically powers down for a calm, restorative nap.",
        icon: "nap",
    },
    {
        time: "5:30 PM",
        title: "You Come Home",
        desc: "A happy, mentally fulfilled dog - and zero chewed furniture.",
        icon: "home",
    },
];

export const IN_THE_BOX = [
    "WiggleTug Motor Unit",
    "4 Military-Grade Manual Suction Cups",
    "1.2 m Braided Safety Rope",
    "3 Cylindrical Sleeves",
    "Mint Chew Bone",
    "Ribbed Orange Ball",
    "USB-C Charging Cable",
];

export const SPECS: [string, string][] = [
    ["Dimensions", "38 × 26 × 18 cm (trapezoid base)"],
    ["Weight", "2.9 kg with suction bases"],
    ["Battery life", "2-3 days on Auto-Day pacing"],
    ["Charging input", "USB-C 5V / 2A · ~3 h full charge"],
    ["Suction hold rating", "40 kg per cup on smooth surfaces"],
    ["Sweep bay width", "22 cm box-shaped channel"],
    ["Rope", "Machine-washable braided cotton"],
];

export const SHIPPING_COPY =
    "Free standard shipping across India (3-5 business days), with Express Next-Day available at checkout. Every order includes the 30-day “Happy Dog” return guarantee and a 1-year motor & spring warranty. Returns are free - we email a prepaid pickup label.";

export const TIMERS = ["15M", "30M", "60M", "AUTO"] as const;
export const SPEEDS = [
    { name: "GENTLE", level: 1, dur: "1.7s" },
    { name: "ACTIVE", level: 2, dur: "1.05s" },
    { name: "PREY-CHASE", level: 3, dur: "0.6s" },
] as const;

export const BUTTONS = [
    { id: "power", label: "Power", icon: PowerIcon },
    { id: "lock", label: "Lock", icon: LockKeyholeIcon },
    { id: "timer", label: "Timer", icon: AlarmClockIcon },
    { id: "spring", label: "Spring", icon: SpiralsIcon },
    { id: "speed", label: "Speed", icon: DashboardSpeed01Icon },
] as const;

export const INFO: Record<BtnId, { title: string; desc: string }> = {
    power: {
        title: "Power",
        desc: "Wakes WiggleTug with a friendly greeting and lights up the live status OLED.",
    },
    lock: {
        title: "Lock · 3× press",
        desc: "Paw-proof lock guards every button against accidental presses. Three quick presses unlock it.",
    },
    timer: {
        title: "Timer",
        desc: "Cycles 15m / 30m / 60m / Auto-Day - calm rest breaks between sessions keep your dog engaged across an 8-hour workday.",
    },
    spring: {
        title: "Spring",
        desc: "Toggles the coil's live tug resistance: ON for expand-and-contract tug-of-war, OFF for fixed-rope chase and chew.",
    },
    speed: {
        title: "Speed",
        desc: "Sets zig-zag oscillation and vibration intensity - Gentle, Active, or full Prey-Chase.",
    },
};

export const HARDWARE_ICONS = {
    suction: Magnet01Icon,
    bay: ArrowExpand01Icon,
    battery: BatteryCharging01Icon,
    modular: PuzzleIcon,
} as const;

export const BAR_HEIGHTS = [45, 70, 100, 78, 58];