"use client";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/Select";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

export function SelectScrollable({
	displayKey,
	valueKey,
	onValueChange,
	defaultValue,
	getSelectedValue,
	data,
	placeholder,
	id,
	name,
	errorMsg,
}) {
	const [value, setValue] = useState(defaultValue?.toString() || "");

	const handleChange = (newValue) => {
		setValue(newValue);

		if (getSelectedValue) {
			getSelectedValue(newValue);
		}
		if (onValueChange) {
			onValueChange(newValue);
		}
	};

	return (
		<>
			<Select name={name} id={id} value={value} onValueChange={handleChange}>
				<SelectTrigger className="w-52">
					<SelectValue placeholder={placeholder} />
				</SelectTrigger>
				<SelectContent>
					{data?.length > 0 &&
						data.map((option, index) => {
							const displayValue = option[displayKey] || option?.name;
							const selectValue = option[valueKey] ? option[valueKey]?.toString() : option?.value?.toString();
							return (
								<SelectItem key={index + "" + option[valueKey]?.toString()} value={selectValue}>
									{displayValue}
								</SelectItem>
							);
						})}
				</SelectContent>
			</Select>
			{errorMsg && (
				<p
					className={cn("text-sm opacity-0 mt-1 transition-all text-red-500", {
						"opacity-100": errorMsg,
					})}
				>
					{errorMsg}
				</p>
			)}
		</>
	);
}
