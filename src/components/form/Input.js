import * as React from "react";
import { cn } from "@/libs/utils";
import { ExclamationCircleIcon } from "@heroicons/react/24/solid";

const Input = React.forwardRef(({ className, type, errorMsg, ...props }, ref) => {
	return (
		<>
			<input
				type={type}
				className={cn(
					`flex h-10 w-full rounded-sm border border-borders-basic-subdued bg-backgrounds-primary px-3 py-1 text-sm transition-colors
				focus-visible:outline-none focus-visible:border-borders-basic-subdued focus-visible:ring-0
				file:border-0 file:bg-backgrounds-primary file:text-sm
				placeholder:text-texts-basic-dim
				disabled:cursor-not-allowed disabled:opacity-50`,
					className
				)}
				ref={ref}
				{...props}
			/>
			{errorMsg && (
				<div
					className={cn("flex gap-1 items-center opacity-0", {
						"opacity-100": errorMsg,
					})}
				>
					<ExclamationCircleIcon className="size-3 text-icons-critical-base" />
					<p className="text-texts-critical-base text-xs">{errorMsg}</p>
				</div>
			)}
		</>
	);
});
Input.displayName = "Input";

export { Input };
