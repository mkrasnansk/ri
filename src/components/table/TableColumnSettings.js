import { Checkbox } from "@/components/ui/form/Checkbox";
import { Label } from "@/components/ui/form/Label";
import { useI18n } from "@/locales/client";
import { getCols, setPageColumns } from "@/store/features/columns/colSlice";
import { handleOpenModal } from "@/store/features/modal/modalSlice";
import { ArrowPathIcon } from "@heroicons/react/24/outline";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { DisabledCheckbox } from "../form/DisabledCheckbox";
import { AbsoluteModalSpinner } from "../SpinnerDefault";
import { debounce } from "lodash-es";
import { cn } from "@/lib/utils";

export const TableColumnSettings = ({ tableName, baseColState, triggerTableReload }) => {
	const dispatch = useDispatch();
	const t = useI18n();

	const columnVisibility = useSelector((state) => getCols(state, tableName));
	const [columns, setColumns] = useState(columnVisibility);
	const [loading, setLoading] = useState(false);
	const [resetLoading, setResetLoading] = useState(false);

	const handleChange = (checked, label) => {
		const updatedBasicColumns = columns.basicColumns?.map((column) => {
			if (column.label === label) {
				return {
					...column,
					enabled: checked,
				};
			}
			return column;
		});

		const updatedSmartColumns = columns.smartColumns.map((column) => {
			if (column.label === label) {
				return {
					...column,
					enabled: checked,
				};
			}
			return column;
		});

		const updatedColumns = {
			basicColumns: updatedBasicColumns,
			smartColumns: updatedSmartColumns,
		};

		setColumns(updatedColumns);
	};

	const save = () => {
		setLoading(true);
		const fn = debounce(() => {
			dispatch(setPageColumns({ columns: columns, tableName: tableName }));
			triggerTableReload();
			dispatch(handleOpenModal(false));
		}, 500);
		fn();
	};

	const reset = () => {
		setResetLoading(true);
		const fn = debounce(() => {
			setColumns(baseColState);
			dispatch(setPageColumns({ columns: baseColState, tableName: tableName }));
			setResetLoading(false);
		}, 500);
		fn();
	};

	return (
		<div>
			<div className="flex flex-row items-center justify-between w-full">
				<p className="font-inter text-lg/[27px] tracking-tightest font-bold text-texts-on-basic-white-intense mb-4">
					{t("columnSettings.title")}
				</p>
			</div>
			{loading && <AbsoluteModalSpinner />}
			<div className="flex flex-col divide-y-2 divide-borders-basic-muted gap-y-6">
				<div className="flex flex-row w-full gap-x-6">
					<div className="flex flex-col w-1/2 gap-y-4">
						<p className="font-inter text-sm/[18px] font-semibold text-texts-basic-intense">
							{t("columnSettings.basicColumns")}
						</p>
						{columns?.basicColumns
							?.filter((e) => !!e.label)
							.map((col, index) => (
								<div key={index} className="flex items-center gap-2">
									{col.disabled === true ? (
										<DisabledCheckbox id={col.label} checked={col.disabled} />
									) : (
										<Checkbox
											id={col.label}
											checked={col.enabled}
											onCheckedChange={(val) => handleChange(val, col.label)}
										/>
									)}

									<Label htmlFor={col.label}>{t(col.label)}</Label>
								</div>
							))}
					</div>
					<div className="flex flex-col w-1/2 gap-y-4">
						<p className="font-inter text-sm/[18px] font-semibold text-texts-basic-intense items-start">
							{t("columnSettings.moreColumns")}
						</p>
						{columns?.smartColumns
							?.filter((e) => !!e.label)
							.map((col, index) => (
								<div key={index} className="flex items-center gap-2">
									{col.disabled === true ? (
										<DisabledCheckbox
											id={col.label}
											checked={col.disabled}
											onCheckedChange={(val) => handleChange(val, col.label)}
										/>
									) : (
										<Checkbox
											id={col.label}
											checked={col.enabled}
											onCheckedChange={(val) => handleChange(val, col.label)}
										/>
									)}

									<Label htmlFor={col.label}>{t(col.label)}</Label>
								</div>
							))}
					</div>
				</div>

				<div className="flex flex-row justify-between w-full pt-6">
					<button
						aria-label="btn"
						className="flex flex-row items-center border border-borders-basic-subdued bg-surfaces-basic-white space-x-2 rounded px-[10px] py-3"
						onClick={() => reset()}
					>
						<ArrowPathIcon
							className={cn("h-[18px] w-[18px] text-icons-basic-base", resetLoading ? "animate-spin" : "")}
						/>
						<p className="font-inter text-base/[20px] font-semibold text-texts-on-basic-white-base">
							{t("columnSettings.reset")}
						</p>
					</button>

					<button
						aria-label="btn"
						className="bg-surfaces-basic-intense px-[14px] py-3 rounded w-1/3"
						onClick={() => {
							save();
						}}
					>
						<p className="font-inter text-base/[20px] font-semibold text-texts-on-basic-intense-base">
							{t("columnSettings.save")}
						</p>
					</button>
				</div>
			</div>
		</div>
	);
};
