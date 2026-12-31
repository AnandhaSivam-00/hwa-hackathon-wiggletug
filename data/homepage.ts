import { BtnId } from "@/lib/types";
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

/** Base product features */
export const WHY_CARDS: {
    icon: "wave" | "spring" | "timer";
    title: string;
    body: string;
    illustration: "zigzag" | "spring" | "rhythm";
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

export const TIMERS = ["15m", "30m", "60m", "Auto"] as const;
export const SPEEDS = [
    { name: "Gentle", level: 1, dur: "1.7s" },
    { name: "Active", level: 2, dur: "1.05s" },
    { name: "Prey-Chase", level: 3, dur: "0.6s" },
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

export const BAR_HEIGHTS = [42, 21, 100, 81, 32, 91, 67, 78, 49];