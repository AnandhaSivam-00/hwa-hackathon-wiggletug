import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface ListItemProps {
    number: ReactNode;
    children: ReactNode;
    className?: string;
    markerClassName?: string;
    contentClassName?: string;
}

const ListItem = ({
    number,
    children,
    className,
    markerClassName = "bg-cream-deep",
    contentClassName = "pt-1 leading-6 text-forest-soft",
}: ListItemProps) => {
    return (
        <li className={cn("flex gap-4", className)}>
            <span
                className={cn(
                    "grid size-8 shrink-0 place-items-center rounded-sm bg-cream-deep text-sm font-bold text-forest",
                    markerClassName,
                )}
            >
                {number}
            </span>
            <div className={contentClassName}>{children}</div>
        </li>
    );
};

export default ListItem;