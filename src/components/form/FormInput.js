import { useI18n, useScopedI18n } from "@/locales/client";
import { ArrowUpTrayIcon } from "@heroicons/react/24/outline";
import { ExclamationCircleIcon } from "@heroicons/react/20/solid";
import { Label } from "@radix-ui/react-label";
import React, { useCallback, useEffect, useState } from "react";
import { useController } from "react-hook-form";
import { useSelector } from "react-redux";
import { Checkbox } from "./Checkbox";
import { RadioGroup, RadioGroupItem } from "./Radio";
import { ReactSelect } from "./select/ReactSelect";
import { Textarea } from "./Textarea";
import { TrashIcon } from "@radix-ui/react-icons";
import { cn } from "@/lib/utils";

const InputBox = React.forwardRef((props, ref) => {
	const { field, fieldState } = useController(props);
	const { name, type, change, placeholder, disabled } = props;
	return (
		<input
			className={cn(
				"relative flex w-full h-10 px-3 py-1 text-sm transition-all duration-300 border border-borders-basic-subdued bg-backgrounds-primary focus-visible:outline-none focus-visible:border-borders-basic-subdued focus-visible:ring-0 file:border-0 file:bg-backgrounds-primary file:text-sm placeholder:text-texts-on-basic-white-subdued rounded-esm ",
				!!disabled ? "border-borders-basic-subdued bg-surfaces-basic-subdued text-texts-on-basic-white-intense" : ""
			)}
			type={type}
			name={name}
			id={name}
			onChange={change}
			ref={ref}
			value={field.value}
			placeholder={placeholder}
			disabled={!!disabled}
		/>
	);
});
InputBox.displayName = "InputBox";

const NumberBox = React.forwardRef((props, ref) => {
	const { field, fieldState } = useController(props);
	const { name, type, change, placeholder, disabled } = props;
	return (
		<input
			className="relative flex w-full h-10 px-3 py-1 text-sm transition-all duration-300 border border-borders-basic-subdued bg-backgrounds-primary focus-visible:outline-none focus-visible:border-borders-basic-subdued focus-visible:ring-0 file:border-0 file:bg-backgrounds-primary file:text-sm placeholder:text-texts-on-basic-white-subdued rounded-esm "
			min={0}
			type={type}
			name={name}
			id={name}
			onChange={change}
			ref={ref}
			value={field.value}
			placeholder={placeholder}
			disabled={!!disabled}
		/>
	);
});
NumberBox.displayName = "NumberBox";

const FileBox = React.forwardRef((props, ref) => {
	const session = useSelector((state) => state.session.sessionState);
	const { field, fieldState } = useController(props);
	const { name, type, change, placeholder, initialId, disabled } = props;
	const [image, setImage] = useState(null);
	const [image2, setImage2] = useState(null);

	useEffect(() => {
		if (initialId) {
			const imageUrl = `${session.activeDomainUrl}/image/${initialId}`;
			setImage2(imageUrl);
		}
	}, [initialId]);

	const onImageChange = (event) => {
		if (!!disabled) {
			return;
		}
		if (event.target.files && event.target.files[0]) {
			setImage(URL.createObjectURL(event.target.files[0]));
			field.onChange(event.target.files[0]);
		}
	};

	const handleDelete = () => {
		if (!!disabled) {
			return;
		}
		setImage(null);
		setImage2(null);
		field.onChange(null);
	};

	return (
		<div>
			{image2 && !image ? (
				<div className="relative flex items-center justify-center w-full h-64 grid-cols-2 border-2 border-gray-300 border-dashed rounded-lg bg-gray-50 dark:bg-gray-700">
					<div className="flex items-center justify-center w-full">
						<img id="imageId" src={`${session.activeDomainUrl}/image/${initialId}`} className="w-auto h-56 " alt="Uploaded Image" />
					</div>
					<div className="absolute bottom-2 right-4">
						<TrashIcon className="w-8 h-6 cursor-pointer hover:bg-slate-200 hover:rounded-lg" onClick={handleDelete} />
					</div>
				</div>
			) : null}
			{!image2 && !image ? (
				<label
					htmlFor={name}
					className="flex flex-col items-center justify-center w-full h-64 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50  dark:bg-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:hover:border-gray-500 dark:hover:bg-gray-600"
				>
					<div className="flex flex-col items-center justify-center pt-5 pb-6">
						<ArrowUpTrayIcon className="w-8 h-6" />
						<p className="hidden pt-3 mb-2 text-sm text-gray-500 dark:text-gray-400 md:block">
							<span className="items-center font-semibold">Click to upload</span> or drag and drop
						</p>
						<p className="hidden text-xs text-gray-500 dark:text-gray-400 md:block">SVG, PNG, JPG</p>
					</div>
					<input
						className="hidden"
						type="file"
						name={name}
						id={name}
						onChange={onImageChange}
						ref={ref}
						placeholder={placeholder}
					/>
				</label>
			) : null}
			{image ? (
				<div className="relative flex items-center justify-center w-full h-64 grid-cols-2 border-2 border-gray-300 border-dashed rounded-lg bg-gray-50 dark:bg-gray-700">
					<div className="flex items-center justify-center w-full">
						<img id="imageId" src={image} className="w-auto h-56" />
					</div>
					<div className="absolute bottom-2 right-4">
						<TrashIcon className="w-8 h-6 cursor-pointer hover:bg-slate-200 hover:rounded-lg" onClick={handleDelete} />
					</div>
				</div>
			) : null}
		</div>
	);
});
FileBox.displayName = "FileBox";

const AreaBox = React.forwardRef((props, ref) => {
	const t = useI18n();
	const { field, fieldState } = useController(props);
	const { name, type, change, placeholder, disabled, rows, maxLength } = props;
	return (
		<Textarea
			maxLength={maxLength}
			name={name}
			id={name}
			onChange={change}
			ref={ref}
			value={field.value}
			placeholder={t(placeholder)}
			disabled={!!disabled}
			rows={rows}
			className={cn(
				"relative flex w-full h-10 px-3 py-1 md:text-sm transition-all duration-300 border border-borders-basic-subdued bg-backgrounds-primary focus-visible:outline-none focus-visible:border-borders-basic-subdued focus-visible:ring-0 file:border-0 file:bg-backgrounds-primary file:text-sm placeholder:text-texts-on-basic-white-subdued rounded-esm ",
				!!disabled ? "border-borders-basic-subdued bg-surfaces-basic-subdued text-texts-on-basic-white-intense" : ""
			)}
		/>
	);
});
AreaBox.displayName = "AreaBox";

const StateReduxData = (fetch) => {
	const data = useSelector((state) => state[fetch].data);
	return data;
};

const SelectBox = React.forwardRef((props, ref) => {
	const { field, fieldState } = useController(props);
	const { name, placeholder, optionsData, roundedCls, creatableOption = false, disabled, nestedRef } = props;
	const data = optionsData.fetch === "api" ? optionsData.data : StateReduxData(optionsData.fetch);
	let active = data.find((e) => e.value == field.value);
	const [options, setOptions] = useState(data);

	return (
		<ReactSelect
			options={options}
			setOptions={setOptions}
			placeholder={placeholder}
			value={field}
			// label={!active ? active?.label : null}
			name={name}
			id={name}
			change={() => {}}
			roundedCls={roundedCls}
			{...props}
			ref={nestedRef}
			creatableOption={creatableOption}
		/>
	);
});
SelectBox.displayName = "SelectBox";

const RadioBox = React.forwardRef((props, ref) => {
	const { field, fieldState } = useController(props);
	const { name, change, optionsData, label, disabled } = props;
	const data = optionsData?.groupOptions;
	const t = useI18n();
	return (
		<RadioGroup
			className={cn(label !== "" ? " mt-3 " : "")}
			name={name}
			id={name}
			onValueChange={change}
			value={field.value}
			defaultValue={field.value}
			ref={ref}
			disabled={!!disabled}
		>
			{data?.length > 0 &&
				data &&
				data?.map((item, index) => (
					<div key={index} className="flex items-center space-x-2">
						<RadioGroupItem value={item.value} id={item.value} />
						<Label className="text-sm" htmlFor={item.value}>
							{t(item.name)}
						</Label>
					</div>
				))}
		</RadioGroup>
	);
});
RadioBox.displayName = "RadioBox";

const ColorPickBox = React.forwardRef((props, ref) => {
	const { field, fieldState } = useController(props);
	const { name, change, placeholder, disabled } = props;
	return (
		<div className="flex flex-row w-full">
			<input
				className="relative flex w-full h-10 px-3 py-1 text-sm transition-all duration-300 border border-r-0 rounded-l-sm border-borders-basic-subdued bg-backgrounds-primary focus-visible:outline-none focus-visible:border-borders-basic-subdued focus-visible:ring-0 file:border-0 file:bg-backgrounds-primary file:text-sm placeholder:text-texts-on-basic-white-subdued"
				type="text"
				name={name}
				id={name}
				onChange={change}
				value={field.value}
				disabled={!!disabled}
				placeholder={placeholder}
			/>
			<div className="relative flex w-10 h-10 px-3 py-1 overflow-hidden text-sm transition-all duration-300 border rounded-r-sm border-borders-basic-subdued bg-backgrounds-primary focus-visible:outline-none focus-visible:border-borders-basic-subdued focus-visible:ring-0 file:border-0 file:bg-backgrounds-primary file:text-sm placeholder:text-texts-basic-dim ">
				<input
					id={name}
					name={name}
					type="color"
					className="absolute w-20 h-20 transform -translate-x-1/2 -translate-y-1/2 cursor-pointer top-1/2"
					value={field.value}
					onChange={change}
					title="Choose your color"
					disabled={!!disabled}
				/>
			</div>
		</div>
	);
});
ColorPickBox.displayName = "ColorPickBox";

const InputCheckBox = React.forwardRef((props, ref) => {
	const { field, fieldState } = useController(props);
	const { name, label, change, disabled } = props;
	const t = useI18n();
	return (
		<div className="flex items-center gap-1">
			<Checkbox id={name} name={name} checked={!!field.value} onCheckedChange={change} disabled={!!disabled} />
			<Label htmlFor={name}>{t(`${label}`)}</Label>
		</div>
	);
});
InputCheckBox.displayName = "InputCheckBox";

const ErrorMessage = ({ message }) => {
	const t = useScopedI18n("form.errors");
	return (
		<div className="flex gap-1 items-center ">
			<ExclamationCircleIcon className="size-3.5 text-icons-critical-base" />
			<p className="text-texts-critical-base text-xs">{t(message)}</p>
		</div>
	);
};
const FormInput = React.forwardRef((props, ref) => {
	const t = useI18n();
	const { field, fieldState } = useController(props);

	const validateMemo = useCallback(() => {
		if (!!props.error && !fieldState.error && !fieldState.isDirty) {
			return props.error.message && <ErrorMessage message={props.error.message} />;
		} else if (!!props.error && !!props.error.message) {
			return <ErrorMessage message={props.error.message} />;
		} else if (!!props.error && !fieldState.error && !!fieldState.invalid) {
			return props.error.message && <ErrorMessage message={props.error.message} />;
		} else if (!!props.error && !!props.error.message && !!fieldState.error && !!fieldState.error.message) {
			return fieldState.error.message && <ErrorMessage message={fieldState.error.message} />;
		} else if (!!fieldState.error && !!fieldState.error.message) {
			return fieldState.error.message && <ErrorMessage message={fieldState.error.message} />;
		}
	}, [props.error, fieldState]);

	return (
		<>
			{props.type !== "checkbox" && (
				<div className="mb-1 text-sm text-texts-basic-dim font-normal ">
					<Label htmlFor={props.name}>{t(`${props.label}`)}</Label>
				</div>
			)}
			{props.type === "text" && <InputBox ref={ref} {...props} />}
			{props.type === "file" && <FileBox ref={ref} {...props} />}
			{props.type === "select" && <SelectBox ref={ref} {...props} />}
			{props.type === "email" && <InputBox ref={ref} {...props} />}
			{props.type === "number" && <NumberBox ref={ref} {...props} />}
			{props.type === "tel" && <InputBox ref={ref} {...props} />}
			{props.type === "radio" && <RadioBox ref={ref} {...props} />}
			{props.type === "date" && <InputBox ref={ref} {...props} />}
			{props.type === "datetime-local" && <InputBox ref={ref} {...props} />}
			{props.type === "checkbox" && <InputCheckBox ref={ref} {...props} />}
			{props.type === "color" && <ColorPickBox ref={ref} {...props} />}
			{props.type === "area" && <AreaBox ref={ref} {...props} />}
			<div className="absolute">{validateMemo()}</div>
		</>
	);
});
FormInput.displayName = "FormInput";

export default FormInput;
