"use client";

import * as React from "react";
import * as CheckboxPrimitive from "@radix-ui/react-checkbox";
import { CheckIcon } from "@radix-ui/react-icons";
import { cn } from "@/libs/utils";

export const Checkbox = React.forwardRef(
  ({ className, errorMsg, ...props }, ref) => {
    return (
      <>
        <CheckboxPrimitive.Root
          ref={ref}
          className={cn(
            "peer h-[20px] w-[20px] shrink-0 rounded-md border border-borders-basic-subdued bg-backgrounds-primary transition-all focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-surfaces-basic-dim data-[state=checked]:text-intense",
            className
          )}
          {...props}
        >
          <CheckboxPrimitive.Indicator
            className={cn("flex items-center justify-center text-current")}
          >
            <CheckIcon className="w-4 h-4" />
          </CheckboxPrimitive.Indicator>
        </CheckboxPrimitive.Root>
        {errorMsg && (
          <p
            className={cn(
              "text-sm opacity-0 mt-1 transition-all text-red-500",
              { "opacity-100": !!errorMsg }
            )}
          >
            {errorMsg}
          </p>
        )}
      </>
    );
  }
);
Checkbox.displayName = CheckboxPrimitive.Root.displayName;
