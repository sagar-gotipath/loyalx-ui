import {
  CircleCheckIcon,
  InfoIcon,
  Loader2Icon,
  OctagonXIcon,
  TriangleAlertIcon,
} from "lucide-react"
import { useTheme } from "next-themes"
import { Toaster as Sonner, type ToasterProps } from "sonner"

const Toaster = ({ ...props }: ToasterProps) => {
  const { theme = "system" } = useTheme()

  return (
    <Sonner
      theme={theme as ToasterProps["theme"]}
      className="toaster group"
      icons={{
        success: <CircleCheckIcon className="size-5" />,
        info: <InfoIcon className="size-5" />,
        warning: <TriangleAlertIcon className="size-5" />,
        error: <OctagonXIcon className="size-5" />,
        loading: <Loader2Icon className="size-5 animate-spin" />,
      }}
      toastOptions={{
        classNames: {
          toast:
            "!p-4 !gap-3 !rounded-lg !border !shadow-lg !items-start",
          title: "!text-sm !font-semibold !leading-snug !text-foreground",
          description:
            "!text-[13px] !leading-relaxed !text-muted-foreground !mt-0.5",
          icon: "!mt-0.5",
          actionButton:
            "!h-8 !px-3 !text-xs !font-medium !rounded-md",
          cancelButton:
            "!h-8 !px-3 !text-xs !font-medium !rounded-md",
          success: "!bg-[var(--color-tint-mint-50)] !border-[color:var(--color-tint-mint-100)]",
          error: "!bg-[var(--color-tint-rose-50)] !border-[color:var(--color-tint-rose-100)]",
          warning: "!bg-[var(--color-tint-sand-50)] !border-[color:var(--color-tint-sand-100)]",
          info: "!bg-[var(--color-tint-sky-50)] !border-[color:var(--color-tint-sky-100)]",
        },
      }}
      style={
        {
          "--width": "400px",
          "--normal-bg": "var(--color-surface)",
          "--normal-text": "var(--color-foreground)",
          "--normal-border": "var(--color-border)",
          "--success-bg": "var(--color-tint-mint-50)",
          "--success-text": "var(--color-tint-mint-fg)",
          "--success-border": "var(--color-tint-mint-100)",
          "--error-bg": "var(--color-tint-rose-50)",
          "--error-text": "var(--color-tint-rose-fg)",
          "--error-border": "var(--color-tint-rose-100)",
          "--warning-bg": "var(--color-tint-sand-50)",
          "--warning-text": "var(--color-tint-sand-fg)",
          "--warning-border": "var(--color-tint-sand-100)",
          "--info-bg": "var(--color-tint-sky-50)",
          "--info-text": "var(--color-tint-sky-fg)",
          "--info-border": "var(--color-tint-sky-100)",
          "--border-radius": "var(--radius-lg)",
        } as React.CSSProperties
      }
      {...props}
    />
  )
}

export { Toaster }
