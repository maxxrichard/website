import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
import { Slot } from "radix-ui"

// One primary (the only filled button) and one secondary look, 44px tall, 8px corners.
// Hover is gated to real pointers; a press always answers.
// Outlined pills: the primary has a full-strength outline, the secondary a quiet one. On
// hover a fill sweeps in from the left (real pointers only); a press always answers.
const sweep = "relative isolate overflow-hidden before:absolute before:inset-0 before:-z-10 before:origin-left before:scale-x-0 before:rounded-[inherit] before:transition-transform before:duration-300 before:ease-[cubic-bezier(.23,1,.32,1)] [@media(hover:hover)_and_(pointer:fine)]:hover:before:scale-x-100"
const buttonVariants = cva(
  "group/btn inline-flex max-w-full shrink-0 items-center justify-center gap-2 rounded-full font-sans font-medium whitespace-nowrap select-none transition-[background-color,border-color,color,transform] duration-200 ease-[cubic-bezier(.23,1,.32,1)] active:scale-[.97] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-55 aria-invalid:border-destructive [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: `border border-foreground bg-transparent text-foreground before:bg-foreground [@media(hover:hover)_and_(pointer:fine)]:hover:text-background ${sweep}`,
        destructive: "bg-destructive text-white",
        outline: `border border-line-strong bg-transparent text-foreground before:bg-foreground [@media(hover:hover)_and_(pointer:fine)]:hover:border-foreground [@media(hover:hover)_and_(pointer:fine)]:hover:text-background ${sweep}`,
        secondary: `border border-line-strong bg-transparent text-foreground before:bg-foreground [@media(hover:hover)_and_(pointer:fine)]:hover:border-foreground [@media(hover:hover)_and_(pointer:fine)]:hover:text-background ${sweep}`,
        ghost: "text-foreground [@media(hover:hover)_and_(pointer:fine)]:hover:bg-accent",
        link: "h-auto px-0 text-foreground underline decoration-gold decoration-2 underline-offset-4",
      },
      size: {
        default: "h-11 px-6 text-[15px] max-sm:h-10 max-sm:px-4 max-sm:text-[13px]",
        xs: "h-9 px-3.5 text-sm",
        sm: "h-9 px-4 text-sm pointer-coarse:h-10 max-sm:h-9 max-sm:px-3.5 max-sm:text-[12.5px]",
        lg: "h-12 px-7 text-base max-sm:h-10 max-sm:px-[18px] max-sm:text-[13.5px]",
        icon: "size-11 max-sm:size-10",
        "icon-xs": "size-9",
        "icon-sm": "size-9 pointer-coarse:size-11",
        "icon-lg": "size-12",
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

/** The one arrow the site uses. It steps right when its button or row is hovered. */
function Arrow({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("size-4 transition-transform duration-200 ease-[cubic-bezier(.23,1,.32,1)] [@media(hover:hover)_and_(pointer:fine)]:group-hover/btn:translate-x-1", className)}
    >
      <path d="M2.5 8h10.5M8.5 3.5 13 8l-4.5 4.5" />
    </svg>
  )
}

export { Button, Arrow, buttonVariants }
