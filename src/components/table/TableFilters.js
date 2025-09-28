"use client";
import { cn, isEmptyObject } from "@/libs/utils";
import { clearFilter } from "@/store/features/filters/filtersSlice";
import { PlusIcon, TrashIcon } from "@heroicons/react/20/solid";
import { isObject } from "lodash-es";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import FilterDropdown from "./FilterDropdown";
import FilterDropdownDatePicker from "./FilterDropdownDatePicker";
import FilterDropdownRange from "./FilterDropdownRange";
import FilterRadioDropdown from "./FilterRadioDropdown";
import GlobalSearchInput from "./GlobalSearchInput";
import TableSwitch from "./TableSwitch";

const FilterDropdownComponents = {
	checkbox: FilterDropdown,
	radio: FilterRadioDropdown,
	range: FilterDropdownRange,
	date: FilterDropdownDatePicker,
	custom: FilterDropdownDatePicker,
};

const TableFilters = ({
	defaultFilters = [],
	value,
	searchOnChange,
	checkboxOnChange,
	table,
	hiddenFilters = [],
	config,
	enableCardView = false,
	filters,
	setEnableCardView,
	filterTooltip,
	customFilterComponent,
	tableName,
}) => {
	const dispatch = useDispatch();
	const [showHiddenFilters, setShowHiddenFilters] = useState(!config.addMoreFilters);
	const [clear, setClear] = useState(true);

	const filtersCacheData = useSelector((state) => state.filtersCache.data);

	useEffect(() => {
		if (!filters) {
			return;
		}
		const actualTableFilters = filters.map((e) => e.filterName); //['filterName1','filterName2']

		const hasMinOne = actualTableFilters.filter(
			(f) => isObject(filtersCacheData[f]) && !isEmptyObject(filtersCacheData[f])
		);
		if (!hasMinOne.length) {
			cleanAll();
		}
	}, [filtersCacheData]);

	const cleanAll = () => {
		filters.map((filter) => {
			dispatch(clearFilter({ filterName: filter.filterName }));
		});
		setClear(true);
		table.resetColumnFilters();
	};

	const renderFilter = (filter) => {
		const FilterComponent = FilterDropdownComponents[filter.type];
		const options = filtersCacheData[filter.filterName];

		if (FilterComponent) {
			return (
				<FilterComponent
					key={filter.col}
					filterName={filter.name}
					filterItemName={filter.filterName}
					filterOptions={filter.options}
					col={filter.col}
					sortCol={filter.sorting === true ? filter.col : null}
					sortingFn={filter.onSort}
					table={table}
					clear={clear}
					setClear={setClear}
					defaultOptions={options}
					filterTooltip={filterTooltip}
				/>
			);
		}
	};

	return (
		<div className="flex flex-col gap-y-[6px] ">
			<div className="flex flex-row justify-between  ">
				<div className="flex flex-wrap items-center gap-1 pr-4 sm:pr-0 ">
					{!!customFilterComponent && <customFilterComponent.Component />}
					{!!filters && filters.map(renderFilter)}

					{!showHiddenFilters && hiddenFilters.length > 0 && (
						<button
							type="button"
							aria-label="btn"
							className={cn(
								"bg-surfaces-basic-intense relative inline-flex items-center rounded-sm px-3 py-2 text-sm font-semibold text-texts-on-basic-intense-base focus:z-10 outline-none",
								"text-sm font-semibold border rounded-md bg-backgrounds-primary text-basic-base border-borders-basic-subdued py-[7px] leading-4.5"
							)}
							onClick={() => setShowHiddenFilters(true)}
						>
							<PlusIcon className="w-4 h-4" />
							{"table.moreFilters"}
						</button>
					)}

					{showHiddenFilters && hiddenFilters.map(renderFilter)}

					{!clear && (
						<button
							type="button"
							aria-label="btn"
							className={cn(
								"bg-surfaces-basic-intense relative inline-flex items-center rounded-sm px-3 py-2 text-sm font-semibold text-texts-on-basic-intense-base focus:z-10 outline-none",
								"text-sm font-semibold border rounded-md bg-backgrounds-primary text-basic-base border-borders-basic-subdued py-[7px] leading-4.5 w-full sm:w-fit justify-center sm:justify-start"
							)}
							onClick={cleanAll}
						>
							<TrashIcon className="w-4 h-4" />
							{"table.cancelAll"}
						</button>
					)}
				</div>
				<div className="flex items-center">
					<div className="flex flex-row items-center pl-4">
						<div className="relative w-full h-12 mb-3 sm:w-fit sm:mb-0">
							<GlobalSearchInput
								value={value}
								onChange={searchOnChange}
								placeholder={"Vyhľadať..."}
							/>
						</div>
						{config.switchView && <TableSwitch enabled={enableCardView} setEnabled={setEnableCardView} />}
					</div>
				</div>
			</div>
		</div>
	);
};

export default TableFilters;
