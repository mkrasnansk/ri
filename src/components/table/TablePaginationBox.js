import { cn } from "@/libs/utils";
import { useEffect } from "react";
import { ButtonIcon } from "../ButtonIcon";

const TablePaginationBox = ({ table, selectedIndex, setSelectedIndex }) => {
	const pagesPerPage = 7;
	const totalPages = table.getPageCount();

	useEffect(() => {
		table.setPageIndex(selectedIndex);
	}, [selectedIndex]);

	const handleNext = () => {
		if (table.getCanNextPage()) {
			setSelectedIndex(selectedIndex + 1);
		}
	};

	const handlePrevious = () => {
		if (table.getCanPreviousPage()) {
			setSelectedIndex(selectedIndex - 1);
		}
	};

	const handlePage = (index) => {
		setSelectedIndex(index);
	};

	const getPageNumbers = () => {
		const pageNumbers = [];
		const startPage = Math.max(0, selectedIndex - Math.floor(pagesPerPage / 2));
		const endPage = Math.min(totalPages, startPage + pagesPerPage);
		for (let i = startPage; i < endPage; i++) {
			pageNumbers.push(i);
		}
		return pageNumbers;
	};

	return (
		<div className="flex gap-2 p-1 rounded h-fit">
			{selectedIndex > 3 && (
				<ButtonIcon
					press={() => handlePage(0)}
					disabled={!table.getCanPreviousPage()}
					icon={"ChevronDoubleLeftIcon"}
					className="flex items-center justify-center h-6 p-1 border rounded bg-surfaces-basic-white/50 border-borders-basic-subdued text-basic-base hover:bg-borders-basic-subdued min-w-6"
					iconClass="w-4 h-4"
				/>
			)}
			<ButtonIcon
				press={handlePrevious}
				disabled={!table.getCanPreviousPage()}
				icon={"ChevronLeftIcon"}
				className="flex items-center justify-center h-6 p-1 border rounded bg-surfaces-basic-white/50 border-borders-basic-subdued text-basic-base hover:bg-borders-basic-subdued min-w-6"
				iconClass="w-4 h-4"
			/>
			{getPageNumbers().map((item) => (
				<button
					type="button"
					aria-label="btn"
					className={cn(
						"border rounded min-w-6 h-6 bg-surfaces-basic-white/50 border-borders-basic-subdued text-texts-on-basic-white-base",
						{
							"bg-surfaces-basic-muted text-texts-on-basic-muted-dim": selectedIndex === item,
						}
					)}
					key={item}
					onClick={() => handlePage(item)}
				>
					<p className="font-inter font-semibold text-xs/[16px]">{item + 1}</p>
				</button>
			))}
			<ButtonIcon
				press={handleNext}
				disabled={!table.getCanNextPage()}
				icon={"ChevronRightIcon"}
				className="flex items-center justify-center h-6 p-1 border rounded bg-surfaces-basic-white/50 border-borders-basic-subdued text-basic-base hover:bg-borders-basic-subdued min-w-6"
				iconClass="w-4 h-4"
			/>
			{totalPages > 7 && (
				<ButtonIcon
					press={() => handlePage(totalPages - 1)}
					disabled={!table.getCanNextPage()}
					icon={"ChevronDoubleRightIcon"}
					className="flex items-center justify-center h-6 p-1 border rounded bg-surfaces-basic-white/50 border-borders-basic-subdued text-basic-base hover:bg-borders-basic-subdued min-w-6"
					iconClass="w-4 h-4"
				/>
			)}
		</div>
	);
};

export default TablePaginationBox;
