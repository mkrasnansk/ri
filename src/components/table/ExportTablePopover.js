import { useEffect, useState } from "react";
import { Dialog, DialogPanel, Transition, TransitionChild } from "@headlessui/react";
import { ArrowDownTrayIcon, XMarkIcon } from "@heroicons/react/24/outline";
import { exportToExcel } from "@/lib/utils";
import * as RadioGroup from "@radix-ui/react-radio-group";
import { Label } from "@radix-ui/react-label";
import { useI18n } from "@/locales/client";
import { Spinner } from "../Spinner";
import ToastNotification from "../ToastNotification";
import toast from "react-hot-toast";
import { Popover, PopoverContent, PopoverTrigger } from "../Popover";

export const ExportTablePopover = ({ open, setOpen, table }) => {
	const t = useI18n();

	const [fileName, setFileName] = useState(t("export.baseFileName"));
	const [fileType, setFileType] = useState("csv");
	const [currentStatus, setCurrentStatus] = useState(null);

	const exportTable = () => {
		setCurrentStatus("processing");
		//fake lag
		setTimeout(() => {
			exportToExcel(table, fileType, fileName, setCurrentStatus);
		}, 100);
	};

	useEffect(() => {
		if (currentStatus === "completed") {
			toast((Toast) => (
				<ToastNotification
					title={t("export.success.title")}
					message={`${t("export.success.message")} ${fileName}.${fileType}.`}
					t={Toast}
					state={"ok"}
				></ToastNotification>
			));
			setOpen(false);
		} else if (currentStatus === "error") {
			toast((Toast) => (
				<ToastNotification
					title={t("export.error.title")}
					message={t("export.error.message")}
					t={Toast}
					state={"error"}
				></ToastNotification>
			));
			setOpen(false);
		}
	}, [currentStatus]);

	return (
		<Popover open={open} onOpenChange={setOpen} modal={true}>
			<PopoverTrigger asChild>
				<div className="flex items-center justify-end">
					<div className="p-2 border rounded cursor-pointer bg-backgrounds-primary border-borders-basic-subdued">
						<ArrowDownTrayIcon className="w-4 h-4 text-icons-basic-base" />
					</div>
				</div>
			</PopoverTrigger>
			<PopoverContent>
				<div className="flex flex-col w-full gap-y-6">
					<div className="flex flex-col space-y-2">
						<p className="text-sm/[18px] font-inter text-texts-basic-dim">{t("export.fileName")}</p>
						<input
							type="text"
							className="rounded-md border border-borders-basic-subdued font-inter text-sm/[18px] font-normal bg-surfaces-basic-white min-h-12"
							placeholder={t("export.baseFileName")}
							defaultValue={fileName}
							onChange={(e) => setFileName(e.target.value ?? "")}
						></input>
					</div>

					<div className="flex flex-col space-y-6">
						<p className="text-sm/[18px] font-normal font-inter text-texts-basic-dim">{t("export.format")}</p>
						<RadioGroup.Root className="flex flex-row justify-start space-x-6" defaultValue="csv">
							<div className="flex items-center space-x-[6px]">
								<RadioGroup.Item
									id="csv"
									value="csv"
									onClick={(e) => setFileType(e.target.value)}
									className="bg-white w-[20px] h-[20px] rounded-full border border-borders-basic-subdued focus:shadow-black outline-none cursor-pointer data-[state=checked]:border-surfaces-basic-dim data-[state=checked]:border-[7px] data-[state=checked]:bg-icons-on-basic-intense"
								>
									<RadioGroup.Indicator className="relative flex items-center justify-center w-full h-full" />
								</RadioGroup.Item>
								<Label htmlFor="csv" className="font-inter text-sm/[18px] text-texts-basic-intense font-normal">
									CSV
								</Label>
							</div>
							<div className="flex items-center space-x-[6px]">
								<RadioGroup.Item
									id="xlsx"
									value="xlsx"
									onClick={(e) => setFileType(e.target.value)}
									className="bg-white w-[20px] h-[20px] rounded-full border border-borders-basic-subdued focus:shadow-black outline-none cursor-pointer data-[state=checked]:border-surfaces-basic-dim data-[state=checked]:border-[7px] data-[state=checked]:bg-icons-on-basic-intense"
								>
									<RadioGroup.Indicator className="relative flex items-center justify-center w-full h-full" />
								</RadioGroup.Item>
								<Label htmlFor="xlsx" className="font-inter text-sm/[18px] text-texts-basic-intense font-normal">
									XLSX
								</Label>
							</div>
						</RadioGroup.Root>
					</div>

					<div className="flex flex-row justify-start w-full">
						<button
							aria-label="btn"
							className="bg-surfaces-basic-intense px-[14px] py-3 rounded min-w-[200px]"
							onClick={() => {
								exportTable();
							}}
						>
							<div className="flex flex-row justify-center space-x-2">
								{(currentStatus === "saving" || currentStatus === "processing") && <Spinner />}
								<p className="font-inter text-base/[20px] font-semibold text-texts-on-basic-intense-base">
									{t("export.download")}
								</p>
							</div>
						</button>
					</div>
				</div>
			</PopoverContent>
		</Popover>
	);
};
