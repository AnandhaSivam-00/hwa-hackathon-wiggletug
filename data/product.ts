import type { BtnId, RopeId, StrengthId } from "@/lib/types";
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
        image: "/images/addons/dental-chew-bone.webp",
        alt: "Textured mint-teal rubber chew bone with braided attachment cord",
        price: 499,
        isAttachement: true
    },
    {
        id: "ribbed-orange-ball",
        name: "Ribbed Tug Ball",
        detail: "High-grip grooved rubber ball built for intense solo tug-of-war sessions.",
        image: "/images/addons/ribbed-tug-ball.webp",
        alt: "Ribbed vibrant orange rubber chew ball attachment for WiggleTug rope",
        price: 449,
        isAttachement: true
    },
    {
        id: "rope-extension-kit",
        name: "1m Rope Extension Kit",
        detail: "Adds an extra meter of braided cotton safety rope with a locking extender sleeve.",
        image: "/images/addons/rope-extension-kit.webp",
        alt: "Braided cream and orange extension rope with charcoal cylindrical coupler sleeve",
        price: 699,
        isAttachement: true
    },
    {
        id: "coupler-sleeve-3pack",
        name: "Modular Sleeve Pack (Set of 3)",
        detail: "Extra slide-on cylindrical rubber sleeves to mount multiple chew toys along your rope.",
        image: "/images/addons/modular-sleeve-pack.webp",
        alt: "Three matte charcoal cylindrical rubber rope coupler sleeves",
        price: 399,
        isAttachement: true
    },
    {
        id: "treat-tug-pod",
        name: "Treat-Stuffed Tug Pod",
        detail: "Hollow natural-rubber pod that drops kibble as your dog tugs and shakes the rope.",
        image: "/images/addons/treat-stuffed-tug-pod.webp",
        alt: "Hollow treat-dispensing rubber pod attached to a braided cotton rope",
        price: 599,
        isAttachement: true
    },
    {
        id: "crinkle-prey-strip",
        name: "Crinkle Prey Ribbon",
        detail: "Reinforced ripstop fabric tail with safe crinkle paper inside to spark chase instincts.",
        image: "/images/addons/crinkle-prey-ribbon.webp",
        alt: "Durable ripstop crinkle prey ribbon attachment clipped onto a rope sleeve",
        price: 449,
        isAttachement: true
    },
    {
        id: "squeak-prey-pod",
        name: "Bite-Activated Squeaker Pod",
        detail: "Reinforced rubber sound toy with an internal dual-tone squeaker that triggers on every bite and tug.",
        image: "/images/addons/bite-activated-squeaker-podtoy.webp",
        alt: "Durable rubber squeaker sound toy attached to a braided WiggleTug rope sleeve",
        price: 549,
        isAttachement: true
    },
    {
        id: "chime-rattle-ball",
        name: "Motion Chime Rattle Ball",
        detail: "Tough hollow tug ball with a sealed steel chime core that rattles during zig-zag sweeps to keep dogs curious.",
        image: "/images/addons/motion-chime-rattle-ball.webp",
        alt: "Textured rattle sound ball attachment with internal chime core on braided rope",
        price: 499,
        isAttachement: true
    },
    {
        id: "suction-cup-4pack",
        name: "Military-Grade Suction Cups (4-Pack)",
        detail: "Replacement floor and wall vacuum suction pads with manual orange flip-lock levers.",
        image: "/images/addons/suction-cups.webp",
        alt: "Set of four heavy-duty black rubber suction cups with orange locking levers",
        price: 899,
        isAttachement: false
    },
    {
        id: "heavy-spring-coil",
        name: "Heavy-Tugger Spring Coil",
        detail: "High-tensile brushed steel replacement spring rated for strong breeds over 25 kg.",
        image: "/images/addons/steel-spring.webp",
        alt: "Brushed steel heavy-duty replacement tug coil spring",
        price: 799,
        isAttachement: false
    },
    {
        id: "wiggletug-battery-pack",
        name: "WiggleTug Li-Ion Battery Pack (5000mAh)",
        detail: "3.7V 5000mAh (18.5Wh) rechargeable lithium-ion replacement battery with overcharge protection and 2-3 days runtime per charge.",
        image: "/images/addons/wiggletug-Li-Ion-battery-pack.webp",
        alt: "Matte charcoal 3.7V 5000mAh rechargeable lithium-ion battery pack for WiggleTug",
        price: 1299,
        isAttachement: false
    }
] as const;