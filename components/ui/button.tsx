import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[--color-accent] focus-visible:ring-offset-2 focus-visible:ring-offset-[--color-background] disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary:
          "bg-gradient-to-br from-[#00E0D1] to-[#00B8AC] text-[#04181A] shadow-[0_10px_40px_-10px_rgb(0_224_209_/_0.55),0_0_0_1px_rgb(0_224_209_/_0.30)_inset] hover:shadow-[0_18px_60px_-10px_rgb(0_224_209_/_0.75),0_0_0_1px_rgb(0_224_209_/_0.50)_inset] hover:-translate-y-0.5",
        secondary:
          "glass text-white hover:border-[rgb(0_224_209_/_0.35)] hover:bg-[rgb(0_224_209_/_0.06)] hover:shadow-[0_8px_30px_-12px_rgb(0_224_209_/_0.45)]",
        ghost:
          "text-white/80 hover:text-white hover:bg-white/5",
        link:
          "text-[--color-accent] underline-offset-4 hover:underline",
      },
      size: {
        sm: "h-9 px-4 text-xs",
        md: "h-11 px-5",
        lg: "h-13 px-7 text-base",
        xl: "h-14 px-8 text-base",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "lg",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { buttonVariants };
