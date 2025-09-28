import { cn } from "@/lib/utils";
import { ChevronDownIcon, ChevronUpDownIcon, ChevronUpIcon } from "@heroicons/react/24/outline";
import { useState } from "react";

export const SortHeaderWraper = ({ label, column, sort, width, children }) => {
	const [preload, setPreload] = useState(false);
	return (
		<button
			aria-label="btn"
			className={cn(" w-full flex   text-xs", width)}
			type="button"
			onClick={() => {
				setPreload(true);
				requestAnimationFrame(() => {
					column.toggleSorting(column.getIsSorted() === "asc");
				});
			}}
		>
			<div className={cn("relative flex ")}>
				{!!label ? label : children}
				{sort === false && (
					<div className="absolute -right-5 -translate-y-1/4  p-1 ml-1 transition-all rounded hover:bg-foreground/10">
						<ChevronUpDownIcon className={cn("w-4 h-4", !!preload && "text-icons-basic-intense animate-pulse")} />
					</div>
				)}
				{sort === "asc" && (
					<div className="absolute -right-5 -translate-y-1/4 p-1 ml-1 transition-all rounded hover:bg-foreground/10">
						<ChevronDownIcon className={cn("w-4 h-4 ", !!preload && "text-icons-basic-intense animate-pulse")} />
					</div>
				)}
				{sort === "desc" && (
					<div className="absolute -right-5 -translate-y-1/4 p-1 ml-1 transition-all rounded hover:bg-foreground/10">
						<ChevronUpIcon className={cn("w-4 h-4 ", !!preload && "text-icons-basic-intense animate-pulse")} />
					</div>
				)}
			</div>
		</button>
	);
};
