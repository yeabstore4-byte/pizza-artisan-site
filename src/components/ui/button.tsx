import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-xl text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 active:scale-95",
  {
    variants: {
      variant: {
        default:
          "bg-amber-600 text-white shadow hover:bg-amber-700",
        destructive:
          "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
        outline:
          "border border-amber-600/50 bg-transparent text-amber-500 shadow-sm hover:bg-amber-600/10",
        secondary:
          "bg-zinc-800 text-white shadow-sm hover:bg-zinc-700",
        ghost: "hover:bg-white/5 hover:text-white text-gray-400",
        link: "text-primary underline-offset-4 hover:underline",
        primary: "bg-amber-600 text-white hover:bg-amber-700",
      },
      size: {
        default: "h-12 px-8 py-2",
        sm: "h-8 rounded-md px-3 text-xs",
        lg: "h-14 rounded-2xl px-10 text-base",
        icon: "h-9 w-9",
        md: "h-12 px-8",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }