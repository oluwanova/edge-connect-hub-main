import * as React from "react";

import { cn } from "@/lib/utils";

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<"input"> & { variant?: "default" | "search" | "gold" }>(
  ({ className, type, variant = "default", ...props }, ref) => {
    const variants = {
      default: "border-input bg-background focus:border-primary",
      search: "border-border/50 bg-card/50 backdrop-blur-lg focus:border-primary focus:bg-card/80 text-lg h-14 pl-6 pr-12",
      gold: "border-primary/30 bg-card/50 backdrop-blur-lg focus:border-primary focus:shadow-lg focus:shadow-primary/20",
    };
    
    return (
      <input
        type={type}
        className={cn(
          "flex h-10 w-full rounded-lg border px-3 py-2 text-base ring-offset-background transition-all duration-300 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/20 focus-visible:ring-offset-0 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
          variants[variant],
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
