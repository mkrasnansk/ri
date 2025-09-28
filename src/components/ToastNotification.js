import { cn } from "@/libs/utils";
import { XMarkIcon } from "@heroicons/react/20/solid";
import {
  CheckCircleIcon,
  ExclamationTriangleIcon,
  InformationCircleIcon,
} from "@heroicons/react/24/outline";
import { useRef } from "react";
import toast from "react-hot-toast";

export const showToast = (t, message, type) => {
  toast((tt) => (
    <ToastNotification
      title={type === "error" ? t("form.error") : t("form.success")}
      message={message}
      t={tt}
      state={type === "error" ? "error" : "ok"}
    />
  ));
};

export const ToastNotification = ({ t, title, message, icon, state }) => {
  const possibleStates = ["ok", "info", "error", "warning"];

  const toastTitle = useRef(title !== undefined ? title : "Title");
  const toastMessage = useRef(
    message !== undefined ? message : "Example message"
  );
  const toastState = useRef(possibleStates.includes(state) ? state : "error");
  const toastIcon = useRef(
    icon !== undefined ? (
      icon
    ) : toastState.current === "ok" ? (
      <CheckCircleIcon
        className="w-6 h-6 text-icons-on-basic-intense-success"
        aria-hidden="true"
      />
    ) : toastState.current === "info" ? (
      <InformationCircleIcon
        className="w-6 h-6 text-icons-on-basic-intense-progress"
        aria-hidden="true"
      />
    ) : toastState.current === "error" ? (
      <ExclamationTriangleIcon
        className="w-6 h-6 text-icons-on-basic-intense-critical"
        aria-hidden="true"
      />
    ) : (
      <ExclamationTriangleIcon
        className="w-6 h-6 text-icons-on-basic-intense-warning"
        aria-hidden="true"
      />
    )
  );

  return (
    <div
      className={`${
        t.visible ? "animate-enter" : "animate-leave"
      } flex flex-row w-full p-2`}
    >
      <div className="">{toastIcon.current}</div>
      <div className="px-4 mt-1">
        <p
          className={cn("overflow-hidden text-sm font-semibold line-clamp-1", {
            "text-texts-on-basic-intense-success": toastState.current === "ok",
            "text-texts-on-basic-intense-progress":
              toastState.current === "info",
            "text-texts-on-basic-intense-critical":
              toastState.current === "error",
            "text-texts-on-basic-intense-warning":
              toastState.current === "warning",
          })}
        >
          {toastTitle.current}
        </p>
        <p className="mt-1 overflow-hidden text-sm text-texts-on-basic-intense-base">
          {toastMessage.current}
        </p>
      </div>
      <div>
        <button
          aria-label="btn"
          type="button"
          className="text-icons-on-basic-intense"
          onClick={() => toast.dismiss(t.id)}
        >
          <span className="sr-only">Close</span>
          <XMarkIcon className="w-6 h-6" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};

export default ToastNotification;
