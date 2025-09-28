import * as React from "react";

import { cn } from "@/lib/utils";

export const Textarea = React.forwardRef(
  (
    {
      className,
      errorMsg,
      rows = 4,
      cols = 4,
      placeholder,
      maxLength,
      value,
      ...props
    },
    ref
  ) => {
    return (
      <>
        <textarea
          {...props}
          value={value}
          rows={rows}
          cols={cols}
          maxLength={maxLength}
          className={cn(
            `flex min-h-[80px] w-full rounded-sm border border-borders-basic-subdued bg-backgrounds-primary
        px-3 py-2 text-sm placeholder:text-texts-on-basic-white-subdued disabled:cursor-not-allowed
        focus-visible:outline-none focus-visible:border-borders-basic-subdued focus-visible:ring-0
        `,
            className
          )}
          ref={ref}
          placeholder={placeholder}
        />
        {!!maxLength && (
          <div className="text-sm text-texts-basic-base w-full text-end">
            <span>{value.length}</span>
            <span> / {maxLength}</span>
          </div>
        )}
      </>
    );
  }
);
Textarea.displayName = "Textarea";
