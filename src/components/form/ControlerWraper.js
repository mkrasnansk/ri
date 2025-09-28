import { cn } from "@/lib/utils";
import { Controller } from "react-hook-form";
import FormInput from "./FormInput";
import React from "react";

export const ControlerWraper = React.forwardRef(
	({ inputStateChangeHandler = () => {}, item, control, state, className, roundedCls }, ref) => {
		const { optionsData = "", placeholder = "", type, name, label, fullWidth = false, isClearable = false } = item;
		return (
			<div className={cn(fullWidth ? "" : "md:w-1/2 ", "w-full", "p-3", className)}>
				<Controller
					control={control}
					name={name}
					render={({ field, fieldState }) => {
						return (
							<FormInput
								{...item}
								type={type}
								control={control}
								change={(e) => {
									field.onChange(e);
									inputStateChangeHandler(e);
								}}
								label={label}
								name={name}
								error={
									!!state?.issues
										? state.issues?.find((e) => e.path[0] === name)
										: !!fieldState.error
										? fieldState.error
										: "false"
								}
								placeholder={placeholder}
								optionsData={optionsData}
								ref={field.ref}
								{...field}
								{...state}
								roundedCls={roundedCls}
								isClearable={isClearable}
							/>
						);
					}}
				/>
			</div>
		);
	}
);
ControlerWraper.displayName = "ControlerWraper";
