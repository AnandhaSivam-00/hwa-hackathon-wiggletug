import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
import { Slot } from "radix-ui"


const buttonVariants = cva(
    "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-[15px] font-bold transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 active:scale-[0.95] [&_svg]:pointer-events-none [&_svg]:shrink-0 cursor-pointer touch-manipulation select-none",
    {
        variants: {
            variant: {
                default: "[box-shadow:#FFFFFF33_0px_1px_0px_inset,#00000033_0px_1px_2px] bg-primary hover:bg-brand-600 border-[0.8px] border-solid border-transparent text-primary-foreground",
                secondary: "bg-white hover:bg-card text-foreground border-[0.8px] border-solid border-forest-100/60",
                outline: "border-[1.5px] border-ring bg-transparent text-foreground hover:bg-background",
                caramel: "border-[1.5px] border-brand-500 bg-transparent text-brand-500 hover:bg-brand-500/10",
                ghost: "text-foreground hover:bg-foreground/5",
                link: "text-brand-500 underline-offset-4 hover:underline rounded-md",
                forest: "bg-forest-300 text-primary-foreground hover:bg-forest-400 border-[0.8px] border-solid border-transparent [box-shadow:#FFFFFF33_0px_1px_0px_inset,#00000033_0px_1px_2px]",
                destructive: "bg-destructive/80 text-destructive-foreground hover:bg-destructive/90 border-[0.8px] border-solid border-transparent [box-shadow:#FFFFFF33_0px_1px_0px_inset,#00000033_0px_1px_2px]",
            },
            size: {
                default: "h-11 px-7",
                sm: "h-9 px-4 text-sm",
                lg: "h-12 px-8 text-base",
                icon: "size-10",
                iconSm: "size-8",
            },
        },
        defaultVariants: { variant: "default", size: "default" },
    }
)

function Button({
    className,
    variant = "default",
    size = "default",
    asChild = false,
    ...props
}: React.ComponentProps<"button"> &
    VariantProps<typeof buttonVariants> & {
        asChild?: boolean
    }) {
    const Comp = asChild ? Slot.Root : "button"

    return (
        <Comp
            data-slot="button"
            data-variant={variant}
            data-size={size}
            className={cn(buttonVariants({ variant, size, className }))}
            {...props}
        />
    )
}

export { Button, buttonVariants }
