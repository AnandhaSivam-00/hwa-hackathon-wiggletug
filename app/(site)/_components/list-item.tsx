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
    markerClassName = "bg-accent-soft",
    contentClassName = "pt-1 leading-6 text-muted-foreground",
}: ListItemProps) => {
    return (
        <li className={cn("flex gap-4", className)}>
            <span
                className={cn(
                    "grid size-8 shrink-0 place-items-center rounded-sm bg-accent-soft text-sm font-bold text-foreground",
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