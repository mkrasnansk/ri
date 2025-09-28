import { exportToExcel } from "@/lib/utils";
import { useI18n } from "@/locales/client";
import { Label } from "@radix-ui/react-label";
import * as RadioGroup from "@radix-ui/react-radio-group";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useDispatch } from "react-redux";
import { Spinner } from "../Spinner";
import ToastNotification from "../ToastNotification";
import { handleOpenModal } from "@/store/features/modal/modalSlice";

export const ExportTable = ({ table, customId }) => {
	const t = useI18n();
	const dispatch = useDispatch();
	const [fileName, setFileName] = useState(t("export.baseFileName"));
	const [fileType, setFileType] = useState("csv");
	const [currentStatus, setCurrentStatus] = useState(null);

	const exportTable = () => {
		if (fileName.length < 3) {
			toast((Toast) => (
				<ToastNotification
					title={t("export.error.title")}
					message={t("reports.table.exp3Len")}
					t={Toast}
					state={"error"}
				></ToastNotification>
			));
			return;
		}

		setCurrentStatus("processing");
		//fake lag
		setTimeout(() => {
			exportToExcel(table, fileType, fileName, setCurrentStatus, customId);
			!!customId && setCurrentStatus("completed");
		}, 100);
	};

	useEffect(() => {
		setFileName(t(`export.names.${customId || "baseFileName"}`));
	}, []);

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
			dispatch(handleOpenModal(false));
		} else if (currentStatus === "error") {
			toast((Toast) => (
				<ToastNotification
					title={t("export.error.title")}
					message={t("export.error.message")}
					t={Toast}
					state={"error"}
				></ToastNotification>
			));
			dispatch(handleOpenModal(false));
		}
	}, [currentStatus]);

	return (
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
	);
};
