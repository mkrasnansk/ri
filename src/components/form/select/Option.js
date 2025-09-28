import React from "react";
import { cn } from "@/lib/utils";

export const Option = ({ children, isSelected, innerProps, ...rest }) => {
	const isLoginPage = rest.selectProps.isLoginPage;
	return (
		<div
			className={cn(
				"z-50 react-select__option py-[7px] px-2.5 text-texts-on-basic-white-base hover:cursor-pointer hover:bg-surfaces-basic-subdued hover:text-texts-on-basic-subdued-dim w-full",
				{
					"react-select__option_selected": isSelected,
					"hover:bg-[#f4f5f6]": isLoginPage,
				}
			)}
			id={innerProps.id}
			tabIndex={innerProps.tabIndex}
			onClick={innerProps.onClick}
		>
			{children}
		</div>
	);
};
