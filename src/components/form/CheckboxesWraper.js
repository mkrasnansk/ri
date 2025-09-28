import { Controller } from "react-hook-form";
import FormInput from "./FormInput";

export const CheckboxesWraper = ({ checkboxes }) => {
	return (
		<div className="w-full md:w-1/2 p-3">
			<div className="flex flex-col gap-1">
				{checkboxes.map((obj, index) => {
					const { item, control, state } = obj;
					return (
						<Controller
							key={index}
							control={control}
							name={item.name}
							// {...register(item.name, { required: item.require })}
							render={({ field, fieldState }) => {
								return (
									<FormInput
										type={item.type}
										control={control}
										change={(e) => field.onChange(e)}
										label={item.label}
										name={item.name}
										error={
											!!state.issues
												? state.issues?.find((e) => e.path[0] === item.name)
												: !!fieldState.error
												? fieldState.error
												: "false"
										}
										placeholder={item.placeholder}
										optionsData={item.optionsData}
										ref={field.ref}
										{...field}
										{...state}
									/>
								);
							}}
						/>
					);
				})}
			</div>
		</div>
	);
};
