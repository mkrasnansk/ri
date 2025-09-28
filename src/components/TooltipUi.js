"use client";
import * as Tooltip from "@radix-ui/react-tooltip";
import { useState } from "react";
import { useMediaQuery } from "usehooks-ts";

const TooltipUi = ({
  message,
  children,
  direction = "top",
  defaultOpen = false,
  blocked = false,
}) => {
  const [open, setOpen] = useState(false);

  const isDesktop = useMediaQuery("(min-width: 768px)");
  if (blocked) {
    return children;
  }
  return (
    <Tooltip.Provider delayDuration={300}>
      <Tooltip.Root
        open={open}
        defaultOpen={open ?? defaultOpen}
        disableHoverableContent
        onOpenChange={setOpen}
      >
        <Tooltip.Trigger
          asChild
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setOpen(true);
          }}
        >
          {children}
        </Tooltip.Trigger>
        <Tooltip.Portal>
          <Tooltip.Content
            className="z-200 select-none rounded text-gray-600 bg-gray-100  px-1 py-2 text-[15px] leading-none  shadow-[hsl(206_22%_7%_/_35%)_0px_10px_38px_-10px,_hsl(206_22%_7%_/_20%)_0px_10px_20px_-15px] will-change-[transform,opacity] data-[state=delayed-open]:data-[side=bottom]:animate-slideUpAndFade data-[state=delayed-open]:data-[side=left]:animate-slideRightAndFade data-[state=delayed-open]:data-[side=right]:animate-slideLeftAndFade data-[state=delayed-open]:data-[side=top]:animate-slideDownAndFade"
            sideOffset={5}
            collisionPadding={32}
            side={isDesktop ? direction : "top"}
          >
            <div className="max-w-[300px] text-xs">{message}</div>
            <Tooltip.Arrow className="text-gray-100" />
          </Tooltip.Content>
        </Tooltip.Portal>
      </Tooltip.Root>
    </Tooltip.Provider>
  );
};
export default TooltipUi;
