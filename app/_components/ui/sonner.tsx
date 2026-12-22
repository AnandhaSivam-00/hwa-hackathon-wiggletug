"use client"

import { CircleCheckIcon, InformationCircleIcon, Loading03Icon, OctagonXIcon, TriangleAlertIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import { useTheme } from "next-themes"
import { Toaster as Sonner, type ToasterProps } from "sonner"

const Toaster = ({ ...props }: ToasterProps) => {
    const { theme = "system" } = useTheme()

    return (
        <Sonner
            theme={theme as ToasterProps["theme"]}
            className="toaster group"
            icons={{
                success: <HugeiconsIcon icon={CircleCheckIcon} size={16} />,
                info: <HugeiconsIcon icon={InformationCircleIcon} size={16} />,
                warning: <HugeiconsIcon icon={TriangleAlertIcon} size={16} />,
                error: <HugeiconsIcon icon={OctagonXIcon} size={16} />,
                loading: <HugeiconsIcon icon={Loading03Icon} size={16} className="animate-spin" />,
            }}
            style={
                {
                    "--normal-bg": "color-mix(in srgb, var(--popover) 60%, transparent)",
                    "--normal-text": "var(--popover-foreground)",
                    "--normal-border": "var(--border)",
                    "--border-radius": "var(--radius)",
                } as React.CSSProperties
            }
            toastOptions={{
                classNames: {
                    toast: "cn-toast backdrop-blur-md",
                    success: "cn-toast-success",
                    info: "cn-toast-info",
                    warning: "cn-toast-warning",
                    error: "cn-toast-error",
                    loading: "cn-toast-loading",
                },
            }}
            {...props}
        />
    )
}

export { Toaster }