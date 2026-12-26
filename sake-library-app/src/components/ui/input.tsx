import * as React from "react";
import { cn } from "@/lib/utils";

/* Lyra recipe: h-8 (2rem), square corners (rounded-none), Mist border & ring */
const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<"input">>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex h-8 w-full min-w-0 rounded-none border border-input bg-transparent px-2.5 py-1 text-xs text-foreground transition-colors outline-none file:border-0 file:bg-transparent file:text-xs file:font-medium placeholder:text-muted-foreground hover:border-foreground/25 focus-visible:border-ring focus-visible:ring-1 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";

export { Input };
