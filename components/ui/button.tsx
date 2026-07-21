import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

// Restrained by design (product vision §10 — never salesy): no bouncy
// hover scale. Motion is a quiet lift — a soft forest-tinted shadow that
// deepens and a gentle rise on hover, not a snap or a bounce.
//
// "primary" is forest, not gold: gold measures ~2.7:1 against the ivory
// ground (fails WCAG AA's 4.5:1 text minimum), so the brand's muted gold
// is reserved for small accents/hover states, and the deep forest green —
// the brief's actual "Primary" brand color — carries every primary action.
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-semibold tracking-wide transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "bg-forest text-paper shadow-[0_2px_10px_-3px_rgba(31,58,52,0.35)] hover:-translate-y-0.5 hover:bg-forest/95 hover:shadow-[0_10px_24px_-8px_rgba(31,58,52,0.45)]",
        outline:
          "border border-charcoal/20 bg-transparent text-charcoal hover:-translate-y-0.5 hover:border-charcoal/40",
        ghost: "bg-transparent text-charcoal hover:bg-charcoal/5",
        // Understated "quiet luxury" surface — a whisper of fill, a thin
        // low-contrast edge, soft backdrop blur, no shadow. Reads as glass
        // sitting on whatever's behind it rather than a painted button
        // (product ask — the hero CTA should attract through elegance, not
        // contrast).
        glass:
          "border border-charcoal/15 bg-paper/25 text-charcoal backdrop-blur-sm hover:border-charcoal/25 hover:bg-paper/40",
      },
      size: {
        default: "h-11 px-7 py-2",
        sm: "h-9 px-5 text-xs",
        lg: "h-12 px-9 text-base",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
