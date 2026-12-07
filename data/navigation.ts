import {
    Facebook02Icon,
    InstagramIcon,
    NewTwitterIcon,
    YoutubeIcon,
} from "@hugeicons/core-free-icons";

/** Primary header links. Internal targets scroll on the home page. */
export const NAV_LINKS = [
    { label: "How It Works", href: "/#how-it-works", target: "internal" },
    { label: "Shop", href: "/shop/product", target: "external" },
    { label: "Safety & FAQ", href: "/safety-faq", target: "internal" },
] as const;

/** Footer shop column. */
export const SHOP_LINKS = [
    { label: "WiggleTug Core", href: "/shop/product/wiggletug-core" },
    { label: "Chew Attachments", href: "/shop/product/wiggletug-core#addons" },
    { label: "Rope Extension Kits", href: "/shop/product/wiggletug-core#addons" },
    { label: "Replacement Suction Cups", href: "/shop/product/wiggletug-core#addons" },
] as const;

/** Footer support column. */
export const SUPPORT_LINKS = [
    { label: "Setup & Suction Guide", href: "/guide/setups" },
    { label: "Triple-Press Lock Manual", href: "/guide/lock-manual" },
    { label: "Battery & USB-C Care", href: "#battery-care" },
    { label: "Warranty and Returns", href: "#warranty-returns" },
] as const;

/** Footer social destinations. */
export const SOCIAL_LINKS = [
    { id: "facebook", label: "Facebook", href: "#facebook-link", icon: Facebook02Icon },
    { id: "insta", label: "Instagran", href: "#instagram-link", icon: InstagramIcon },
    { id: "x", label: "X", href: "#twitter-link", icon: NewTwitterIcon },
    { id: "youtube", label: "YouTube", href: "#youtube-link", icon: YoutubeIcon },
] as const;