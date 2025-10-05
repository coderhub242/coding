import * as React from "react";
import { Button, ButtonProps } from "./button";
import { cn } from "@/lib/utils";

// Touch-friendly button with larger tap targets
export const TouchButton = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <Button
        ref={ref}
        className={cn(
          "touch-manipulation min-h-[44px] min-w-[44px]", // iOS/Android recommended touch target
          "active:scale-95 transition-transform duration-100", // Touch feedback
          className
        )}
        {...props}
      >
        {children}
      </Button>
    );
  }
);

TouchButton.displayName = "TouchButton";