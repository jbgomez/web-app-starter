// Adapted from the shadcn/ui Button. Keep navigation as a real link.
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

export const buttonVariants = cva(
  "action inline-flex items-center justify-center gap-2 font-semibold",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground",
        link: "text-foreground underline underline-offset-4",
      },
    },
    defaultVariants: { variant: "default" },
  },
);

type Props = ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & { pending?: boolean };
export function Button({
  className,
  variant,
  disabled,
  pending = false,
  type = "button",
  ...props
}: Props) {
  return (
    <button
      type={type}
      className={cn(buttonVariants({ variant }), className)}
      aria-busy={pending}
      disabled={disabled || pending}
      {...props}
    />
  );
}
