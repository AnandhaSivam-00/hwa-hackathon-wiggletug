/** Jump links for the four setup stages. */
export const STEPS = [
    { number: "01", label: "Charge", href: "#charge" },
    { number: "02", label: "Secure", href: "#secure" },
    { number: "03", label: "Customize", href: "#customize" },
    { number: "04", label: "Set up play", href: "#play" },
] as const;

export const LOCK_STEPS = [
    { number: "01", label: "Lock the display", href: "#lock-display" },
    { number: "02", label: "Paw-proof play", href: "#paw-proof" },
    { number: "03", label: "Triple-press to unlock", href: "#unlock" },
    { number: "04", label: "Adjust & re-lock", href: "#relock" },
] as const;

/** Surfaces the suction cups can and cannot seal to. */
export const SURFACES = [
    {
        type: "Vitrified / ceramic tile",
        performance: "Excellent · floor or wall",
        tip: "Keep all four rubber rims centered inside smooth tiles, away from grout lines.",
    },
    {
        type: "Sealed hardwood / marble / granite",
        performance: "Excellent · floor or wall",
        tip: "Wipe away floor polish, dust, and pet hair before locking.",
    },
    {
        type: "Glass / smooth acrylic panels",
        performance: "Excellent · wall mount",
        tip: "Ideal for elevated tug angles on sturdy sliding glass doors.",
    },
    {
        type: "Carpets, rugs & rough concrete",
        performance: "Not recommended",
        tip: "Porous and textured surfaces cannot form an airtight vacuum seal.",
    },
] as const;

/** Plain-language control descriptions for the setup guide. */
export const CONTROLS = [
    {
        name: "Power",
        description: "Press to turn WiggleTug on. The OLED screen lights up with a welcome message and live status icons.",
    },
    {
        name: "Timer",
        description: "Cycle through play and rest intervals for paced sessions and calm nap breaks while you are away.",
    },
    {
        name: "Spring",
        description: "Spring ON lets the internal steel coil expand and contract with each tug. Spring OFF locks its travel for steady, fixed-length chase and chew sessions.",
    },
    {
        name: "Speed",
        description: "Choose how quickly the rope oscillates and vibrates across the sweep bay. Start on the lowest speed for first-time play.",
    },
    {
        name: "Lock",
        description: "Press once to lock the OLED screen and all buttons against curious noses or paws. Press three times continuously to unlock.",
    },
] as const;

export const LOCK_STATES = [
    {
        state: "Locked",
        indicator: "Solid white closed padlock icon",
        response: "All five buttons are disabled; accidental paw presses are ignored.",
        className: "text-tangerine",
    },
    {
        state: "Unlocking",
        indicator: "Padlock icon + 1, 2, then 3 white dots",
        response: "Tracks continuous presses on the Lock button in real time.",
        className: "text-honey",
    },
    {
        state: "Unlocked",
        indicator: "Open padlock icon + active mode icons",
        response: "All five buttons respond immediately for normal control and adjustments.",
        className: "text-olive",
    },
    {
        state: "Charging",
        indicator: "Animated battery icon; lock state preserved",
        response: "To power on after unplugging, unlock with three continuous presses.",
        className: "text-caramel",
    },
] as const;