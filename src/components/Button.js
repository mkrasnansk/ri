import * as React from "react";
import { Slot } from "@radix-ui/react-slot";

import { cn } from "@/libs/utils";

const Button = React.forwardRef(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp className={cn(variant, size, className)} ref={ref} {...props} />
    );
  }
);
Button.displayName = "Button";

export { Button };
