import { TableCellsIcon, RectangleGroupIcon } from "@heroicons/react/24/outline";
import { cn } from "@/libs/utils";
const TableSwitch = ({ enabled, setEnabled }) => {
	return (
		<div className="grid h-12 grid-cols-2 px-1 rounded-sm ms-8 bg-surfaces-basic-subdued w-28">
			<button
				aria-label="btn"
				onClick={() => setEnabled(true)}
				className={cn(enabled == true ? "bg-surfaces-basic-white" : "", "rounded-sm p-0.5 my-1 w-12 h-10")}
			>
				<RectangleGroupIcon className="w-6 h-6 mx-3" />
			</button>
			<button
				aria-label="btn"
				onClick={() => setEnabled(false)}
				className={cn(enabled == false ? "bg-surfaces-basic-white" : "", "rounded-sm p-0.5 my-1 w-12 h-10")}
			>
				<TableCellsIcon className="w-6 h-6 mx-3" />
			</button>
		</div>
	);
};

export default TableSwitch;
