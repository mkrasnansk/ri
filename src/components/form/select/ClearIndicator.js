"use client";

import { cn } from "@/lib/utils";
import { XMarkIcon } from "@heroicons/react/24/outline";

export const ClearIndicator = (props) => {
	const {
		isSegments,
		getStyles,
		innerProps: { ref, ...restInnerProps },
	} = props;
	return (
		<div {...restInnerProps} ref={ref} style={getStyles("clearIndicator", props)}>
			<XMarkIcon
				className={cn("size-5 me-1 text-icons-basic-base", {
					"text-icons-on-basic-subdued-base": isSegments,
				})}
			/>
		</div>
	);
};
