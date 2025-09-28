import { useI18n } from "@/locales/client";
import React, { useEffect, useState } from "react";
import Select from "react-select";
import CreatableSelect from "react-select/creatable";
import { MenuList } from "./MenuList";
import { Option } from "./Option";
import { ClearIndicator } from "./ClearIndicator";
import { DropdownIndicator } from "./DropdownIndicator";
import { components } from "react-select";
import { cn } from "@/lib/utils";
import { SelectSkeleton } from "@/components/segments/SelectSkeleton";
import ClubIcon from "@/components/logos/ClubIcon";

// clearIndicator 		"X"
// container 			"Tento atribút sa zameriava na najvzdialenejší prvok kontajnera"
// control  			"Tento atribút upravuje štýl vstupného poľa, do ktorého používateľ zadáva alebo vyberá možnosti. Farbu pozadia, okraj, vlastnosti písma"
// dropdownIndicator 	"Tento atribút vám umožňuje upraviť štýl šípky rozbaľovacieho indikátora, ktorá sa zobrazuje na pravej strane ovládacieho prvku. "
// group 				"vizuálne oddeľuje skupiny možností"
// groupHeading 		"Tento atribút upravuje štýl nadpisu pre každú skupinu"
// indicatorsContainer 	"Tento atribút sa zameriava na kontajner, ktorý obsahuje indikátor vymazania aj indikátor rozbaľovacieho zoznamu"
// indicatorSeparator	"Tento atribút vám umožňuje upraviť štýl oddeľovača, ktorý sa zobrazí medzi indikátorom vymazania a indikátorom rozbaľovacieho zoznamu"
// input				"Tento atribút vám umožňuje upraviť štýl poľa na zadávanie textu v rámci ovládacieho prvku, do ktorého používateľ zadáva text, aby hľadal možnosti"
// loadingIndicator		"Tento atribút upravuje štýl indikátora načítania, ktorý sa zobrazuje pri asynchrónnom načítavaní možností"
// loadingMessage		"Tento atribút vám umožňuje upraviť štýl správy, ktorá sa zobrazí počas asynchrónneho načítania možností."
// menu					"Tento atribút sa zameriava na rozbaľovaciu ponuku, ktorá sa zobrazí, keď používateľ klikne na ovládací prvok. Farbu pozadia, okraj, výplň, okraj a maximálnu výšku"
// menuList				"Tento atribút sa zameriava na prvok zoznamu, ktorý obsahuje jednotlivé prvky možností v rámci ponuky"
// menuPortal			"Tento atribút vám umožňuje upraviť štýl prvku portálu použitého na vykreslenie rozbaľovacej ponuky"
// multiValue			"Tento atribút je zacielený na prvok kontajnera pre každú vybratú hodnotu v režime s viacerými výbermi."
// multiValueLabel		"Tento atribút sa zameriava na textový štítok pre každú vybratú hodnotu v režime s viacerými výbermi"
// multiValueRemove		"Tento atribút vám umožňuje upraviť štýl ikony odstránenia, ktorá sa zobrazuje vedľa každej vybratej hodnoty v režime viacerých výberov, čo umožňuje používateľovi túto hodnotu odstrániť"
// noOptionsMessage		"Tento atribút upravuje štýl správy, ktorá sa zobrazí, keď sa pre vyhľadávací dopyt nenašli žiadne zodpovedajúce možnosti"
// option				"Tento atribút vám umožňuje štýlovať jednotlivé prvky možností v rámci ponuky. Môžete prispôsobiť ich farbu pozadia, vlastnosti písma, farbu pri umiestnení kurzora myši a výberu"
// placeholder
// singleValue 			"Tento atribút sa zameriava na prvok kontajnera, ktorý zobrazuje aktuálne vybratú hodnotu"
// valueContainer		"Tento atribút sa zameriava na prvok kontajnera, ktorý zalamuje text"

export const ReactSelect = React.forwardRef((props, ref) => {
	const {
		options,
		setOptions,
		value,
		label,
		placeholder,
		name,
		isMulti = false,
		menuIsOpen = false,
		optionLang = "",
		roundedCls,
		change,
		zIndex = "z-10",
		isSegments = false,
		creatableOption,
		isClearable,
		nestedRef,
		isLoading,
		isDisabled = false,
		customWidth,
		isLoginPage = false,
	} = props;
	const [selectedOption, setSelectedOption] = useState(!!value ? value : isMulti ? [] : undefined);

	useEffect(() => {
		setSelectedOption(!!value ? value : isMulti ? [] : undefined);
	}, [value]);

	const handleChange = (e) => {
		if (nestedRef) nestedRef.current = e;
		setSelectedOption(e);
		change(e);
	};

	const handleClear = () => {
		const emptyOption = { value: "", label: "" };
		setSelectedOption(emptyOption);
		change(emptyOption);
	};

	const t = useI18n();
	const createOption = (label) => ({
		label,
		value: 0, // zod validacia
	});
	const handleCreate = (inputValue) => {
		const newOption = createOption(inputValue);
		setOptions((prev) => [...prev, newOption]);
		handleChange(newOption);
	};
	const selectStyles = {
		placeholder: (styles, state) => ({
			...styles,
			fontSize: "14px",
			lineHeight: "20px",
			backgroundColor: isLoginPage
				? "#ffffff"
				: isSegments
					? "var(--surfaces-basic-subdued)"
					: "var(--backgrounds-primary)",
			color: isSegments ? "var(--texts-on-basic-subdued-base)" : "var(--texts-on-basic-white-subdued)",
		}),
		option: (styles, state) => ({
			...styles,
			color: isLoginPage
				? "#98a1ae"
				: state.isSelected
					? "var(--texts-on-basic-subdued-base)"
					: "var(--texts-on-basic-subdued-base)",
			backgroundColor: isLoginPage
				? "#ffffff"
				: state.isSelected
					? "var(--texts-on-basic-subdued-base)"
					: "var(--surfaces-basic-subdued)",
			borderBottom: "1px solid var(--borders-basic-subdued)",
			fontSize: "14px",
			lineHeight: "20px",

			"*": {
				boxShadow: "none !important",
			},
		}),
		control: (styles, state) => ({
			...styles,
			boxShadow: 0,
			border: "0 !important",
			backgroundColor: isLoginPage
				? "#ffffff"
				: isSegments
					? "var(--surfaces-basic-subdued)"
					: "var(--backgrounds-primary)",
			color: isLoginPage
				? "#98a1ae"
				: isSegments
					? "var(--texts-on-basic-subdued-base)"
					: "var(--texts-on-basic-white-intense)",
			cursor: isDisabled ? "not-allowed" : "pointer",
			minWidth: customWidth ? customWidth : "200px",
			"*": {
				boxShadow: "none !important",
			},
		}),
		container: (styles, state) => ({
			...styles,
			backgroundColor: isLoginPage
				? "#ffffff"
				: isSegments
					? "var(--surfaces-basic-subdued)"
					: "var(--backgrounds-primary)",
			border: isLoginPage
				? "1px solid #e8eaed"
				: isSegments
					? "1px solid var(--borders-basic-muted)"
					: "1px solid var(--borders-basic-subdued)",
			borderRadius: "calc(var(--radius) - 4px)",
			cursor: isDisabled ? "not-allowed" : "pointer",
		}),
		input: (styles, state) => ({
			...styles,
			backgroundColor: isLoginPage ? "#ffffff" : "var(--bg-backgrounds-primary)",
			color: isLoginPage
				? "#98a1ae"
				: isSegments
					? "var(--texts-on-basic-subdued-base)"
					: "var(--texts-on-basic-white-intense)",
			borderRadius: "calc(var(--radius) - 4px)",
			cursor: isDisabled ? "not-allowed" : "pointer",
		}),
		singleValue: (styles, state) => ({
			...styles,
			color: isLoginPage
				? "#98a1ae"
				: isSegments
					? "var(--texts-on-basic-subdued-base)"
					: "var(--texts-on-basic-white-intense)",
			fontSize: "14px",
			lineHeight: "20px",
			cursor: isDisabled ? "not-allowed" : "pointer",
		}),
		dropdownIndicator: (styles, state) => ({
			...styles,
			color: isSegments ? "var(--icons-on-basic-subdued-base)" : "var(--icons-basic-base)",
			"&:hover": {
				color: isSegments ? "var(--icons-on-basic-subdued-base)" : "var(--icons-basic-base)",
			},
		}),
		indicatorSeparator: (styles, state) => ({
			...styles,
			display: "none",
		}),
		indicatorsContainer: (styles, state) => ({
			...styles,
			padding: "1px",
		}),
		noOptionsMessage: (styles, state) => ({
			...styles,
			backgroundColor: isSegments ? "var(--surfaces-basic-subdued)" : "var(--backgrounds-primary)",
			color: isSegments ? "var(--texts-on-basic-subdued-base)" : "var(--texts-on-basic-white-intense)",
			fontSize: "14px",
			lineHeight: "20px",
		}),
		valueContainer: (styles, state) => ({
			...styles,
			backgroundColor: isLoginPage
				? "#ffffff"
				: isSegments
					? "var(--surfaces-basic-subdued)"
					: "var(--backgrounds-primary)",
			color: isLoginPage
				? "#98a1ae"
				: isSegments
					? "var(--texts-on-basic-subdued-base)"
					: "var(--texts-on-basic-white-intense)",
			fontSize: "14px",
			lineHeight: "20px",
			cursor: isDisabled ? "not-allowed" : "pointer",
		}),
		menu: (styles, state) => ({
			...styles,
			border: isLoginPage ? "none" : "1px solid var(--surfaces-basic-muted)",
			width: "max-content",
			minWidth: "100%",
			cursor: isDisabled ? "not-allowed" : "pointer",
		}),
		multiValue: (styles, state) => ({
			...styles,
			backgroundColor: "transparent",
			padding: "4px",
			borderRadius: "calc(var(--radius) - 4px)",
			cursor: isDisabled ? "not-allowed" : "pointer",
		}),
		multiValueLabel: (styles, state) => ({
			...styles,
			padding: "0px",
			fontSize: "14px",
			lineHeight: "20px",
			color: isSegments ? "var(--texts-on-basic-subdued-base)" : "var(--texts-on-basic-white-intense)",
			cursor: isDisabled ? "not-allowed" : "pointer",
		}),
		multiValueRemove: (styles, state) => ({
			...styles,
			marginLeft: "4px",
		}),
	};

	const selectComponets = {
		Menu: (props) => (
			<components.Menu
				{...props}
				className={cn("w-max min-w-[100%]", {
					"animate-menu": !isMulti,
				})}
			/>
		),
		MenuList,
		Option,
		DropdownIndicator,
		ClearIndicator: (props) => <ClearIndicator {...props} isSegments={isSegments} handleChange={handleChange} />,
	};
	if (isLoading) return <SelectSkeleton isSegments={isSegments} />;
	if (creatableOption) {
		return (
			<CreatableSelect
				{...props}
				name={name}
				styles={selectStyles}
				isClearable={isClearable}
				onChange={(newValue, actionMeta) => {
					if (actionMeta.action === "clear" && isMulti === false) {
						handleClear();
					} else {
						handleChange(newValue);
					}
				}}
				onCreateOption={handleCreate}
				options={options}
				defaultValue={selectedOption?.value ? selectedOption.value : isMulti ? [] : undefined}
				value={selectedOption}
				components={selectComponets}
				closeMenuOnSelect={!isMulti}
				blurInputOnSelect={!isMulti}
				placeholder={placeholder}
				onMenuClose={() => {
					if (isMulti === true) {
						return;
					} else {
						const menuEl = document.querySelector(`.animate-menu`);
						const containerEl = menuEl?.parentElement;
						const clonedMenuEl = menuEl?.cloneNode(true);
						if (!clonedMenuEl) return;
						clonedMenuEl.classList.add("animate-menu--close");
						clonedMenuEl.addEventListener("animationend", () => {
							containerEl?.removeChild(clonedMenuEl);
						});
						containerEl?.appendChild(clonedMenuEl);
					}
				}}
				formatOptionLabel={(option) => {
					if (optionLang !== "") {
						return t(`${optionLang}.${option.label}`);
					} else {
						return option.label;
					}
				}}
			/>
		);
	}
	return (
		<Select
			{...props}
			name={name}
			className={"border border-1 rounded" + roundedCls + zIndex}
			styles={selectStyles}
			value={selectedOption}
			defaultValue={selectedOption?.value ? selectedOption.value : isMulti ? [] : undefined}
			onChange={(newValue, actionMeta) => {
				if (actionMeta.action === "clear" && isMulti === false) {
					handleClear();
				} else {
					handleChange(newValue);
				}
			}}
			options={options}
			classNamePrefix="react-select"
			components={selectComponets}
			isClearable={isClearable}
			closeMenuOnSelect={!isMulti}
			blurInputOnSelect={!isMulti}
			placeholder={placeholder}
			onMenuClose={() => {
				if (isMulti === true) {
					return;
				} else {
					const menuEl = document.querySelector(`.animate-menu`);
					const containerEl = menuEl?.parentElement;
					const clonedMenuEl = menuEl?.cloneNode(true);
					if (!clonedMenuEl) return;
					clonedMenuEl.classList.add("animate-menu--close");
					clonedMenuEl.addEventListener("animationend", () => {
						containerEl?.removeChild(clonedMenuEl);
					});
					containerEl?.appendChild(clonedMenuEl);
				}
			}}
			formatOptionLabel={(option) => {
				if (isLoginPage) {
					return (
						<div className="flex items-center gap-2">
							<div className=" min-w-6 min-h-6 mt-0.5">
								<div className="relative">
									<ClubIcon variant="icon" clubName={option.value} />
								</div>
							</div>
							<p>{t(`subject.${option.label}`)}</p>
						</div>
					);
				}
				if (optionLang !== "") {
					return t(`${optionLang}.${option.label}`);
				} else {
					return option.label;
				}
			}}
		/>
	);
});
ReactSelect.displayName = "ReactSelect";
