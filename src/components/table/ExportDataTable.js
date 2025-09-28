import { useEffect, useState } from "react";
import { ArrowDownTrayIcon, XMarkIcon } from "@heroicons/react/24/outline";
import { exportToExcel } from "@/lib/utils";
import { useI18n } from "@/locales/client";
import ToastNotification from "../ToastNotification";
import toast from "react-hot-toast";
import { useDispatch } from "react-redux";
import { handleOpenModal, handleTemplateModal } from "@/store/features/modal/modalSlice";
import ExportTableModal from "../dataTable/ExportTableModal";

const ExportDataTable = ({ table, columns, baseName = "" }) => {
	const t = useI18n();
	const dispatch = useDispatch();

	const [fileName, setFileName] = useState(t(baseName));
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

	const open = () => {
		dispatch(
			handleTemplateModal(() => (
				<div className="">
					<ExportTableModal
						fileName={fileName}
						setFileName={setFileName}
						setFileType={setFileType}
						currentStatus={currentStatus}
						press={exportTable}
					/>
				</div>
			))
		);
		dispatch(handleOpenModal(true));
	};
	return (
		<div
			className="flex items-center justify-center w-8 h-8 border rounded border-borders-basic-subdued hover:cursor-pointer"
			onClick={open}
		>
			<ArrowDownTrayIcon className="size-4 text-icons-basic-base" />
		</div>
	);
};

export default ExportDataTable;
