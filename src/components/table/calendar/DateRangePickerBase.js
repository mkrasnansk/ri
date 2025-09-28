"use client";

import { DateTimePicker } from "./Calendar";
import { ChevronRightIcon } from "@heroicons/react/24/outline";
import { useCurrentLocale, useI18n } from "@/locales/client";
import { startOfWeek, endOfWeek, subDays, startOfMonth, endOfMonth, startOfYear, endOfYear } from "date-fns";
import { useEffect, useState } from "react";
import { ButtonDefault } from "../ButtonDefault";
import { enUS, cs, sk } from "date-fns/locale";
import { transformLocaleString } from "@/lib/utils";

const DateRanges = ({ t, setStartDate, setEndDate }) => {
	const today = new Date();
	const handleSetRange = (start, end) => {
		setStartDate(start);
		setEndDate(end);
	};
	const ranges = [
		{ label: "today", start: today, end: today },
		{ label: "yesterday", start: subDays(today, 1), end: subDays(today, 1) },
		{
			label: "thisWeek",
			start: startOfWeek(today, { weekStartsOn: 1 }),
			end: endOfWeek(today, { weekStartsOn: 1 }),
		},
		{
			label: "lastWeek",
			start: subDays(startOfWeek(today, { weekStartsOn: 1 }), 7),
			end: subDays(endOfWeek(today, { weekStartsOn: 1 }), 7),
		},
		{ label: "last7days", start: subDays(today, 6), end: today },
		{ label: "last30days", start: subDays(today, 30), end: today },
		{
			label: "thisMonth",
			start: startOfMonth(today),
			end: endOfMonth(today),
		},
		{
			label: "lastMonth",
			start: startOfMonth(subDays(today, today.getDate())),
			end: endOfMonth(subDays(today, today.getDate())),
		},
		{ label: "thisYear", start: startOfYear(today), end: endOfYear(today) },
		{
			label: "lastYear",
			start: startOfYear(subDays(today, 365)),
			end: endOfYear(subDays(today, 365)),
		},
	];
	return (
		<>
			<div className="items-center hidden p-3 md:flex">
				<div className="flex flex-col items-start gap-1 p-3 rounded bg-surfaces-basic-subdued">
					{!!ranges?.length > 0 &&
						ranges.map((range, index) => (
							<button
								type="button"
								key={range.label}
								onClick={() => handleSetRange(range.start, range.end)}
								className="flex items-center justify-between p-2 text-xs font-medium transition-all rounded hover:bg-surfaces-basic-dim hover:text-texts-on-basic-dim text-texts-on-basic-subdued-base w-44"
							>
								<span>{t(`datepicker.${range.label}`)}</span>
								<ChevronRightIcon className="size-4" />
							</button>
						))}
				</div>
			</div>
		</>
	);
};

export const DateRangePickerBase = ({
	value,
	onValueChange,
	granularity = "day",
	mode = "range",
	isTable = false,
	onSave,
	clear,
	filterName,
	open,
	setOpen,
}) => {
	// mode = range | single
	// documentation -> https://shadcnui-expansions.typeart.cc/docs/datetime-picker

	const t = useI18n();
	const currentLocaleString = useCurrentLocale();
	const [startDate, setStartDate] = useState(!!value?.startDate ? new Date(value?.startDate) : undefined);
	const [endDate, setEndDate] = useState(!!value?.endDate ? new Date(value?.endDate) : undefined);

	const locale = transformLocaleString(currentLocaleString, cs, enUS, sk);

	const handleValueChange = () => {
		if (mode === "range") {
			onValueChange({ from: startDate, to: endDate });
		}
		if (mode === "single") {
			onValueChange(startDate);
		}
		// if (!!setOpen) setOpen(false);
	};

	useEffect(() => {
		if (!onSave) {
			handleValueChange();
		}
	}, [startDate, endDate]);

	useEffect(() => {
		if (clear) {
			setStartDate(undefined);
			setEndDate(undefined);
			onValueChange((prev) => {
				return {
					...prev,
					startDate: undefined,
					endDate: undefined,
				};
			});
		}
	}, [clear]);

	return (
		<>
			<div align="start" className="w-auto bg-backgrounds-primary">
				<div className="flex flex-col w-auto md:flex-row">
					{mode === "range" && <DateRanges t={t} setStartDate={setStartDate} setEndDate={setEndDate} />}
					{mode === "range" ? (
						<>
							<DateTimePicker
								granularity={granularity}
								value={startDate}
								month={startDate}
								onChange={setStartDate}
								showOutsideDays={false}
								weekStartsOn={1}
								locale={locale}
								displayFormat={{ hour24: "dd. MM. yyyy" }}
							/>
							<DateTimePicker
								disabled={!startDate}
								granularity={granularity}
								value={endDate}
								month={endDate}
								onChange={setEndDate}
								showOutsideDays={false}
								weekStartsOn={1}
								locale={locale}
								displayFormat={{ hour24: "dd. MM. yyyy" }}
							/>
						</>
					) : (
						<DateTimePicker
							granularity={granularity}
							value={startDate}
							month={startDate}
							onChange={setStartDate}
							showOutsideDays={false}
							weekStartsOn={1}
							displayFormat={{ hour24: "dd. MM. yyyy" }}
						/>
					)}
				</div>
				{!!onSave && (
					<div className="flex items-center justify-center p-3">
						<ButtonDefault
							disabled={!!startDate && !!endDate ? false : true}
							press={() => onSave()}
							name={t("form.datePickerSave")}
							className="w-[200px] bg-surfaces-basic-intense text-texts-on-basic-intense-base font-semibold self-center"
						/>
					</div>
				)}
			</div>
		</>
	);
};
