"use client";
import { cn } from "@/libs/utils";
import { ArrowPathIcon, PaperAirplaneIcon } from "@heroicons/react/24/outline";
import { useRef, useState } from "react";
import { set } from "zod";

export const ExportPlanEmail = ({ exportPDF }) => {
  const email = useRef();
  const [sending, setSending] = useState(false);
  const [invalid, setInvalid] = useState(false);

  const handleExportPlan = () => {
    setSending(true);
    const emailValue = email.current.value;

    if (!emailValue || emailValue.length < 5) {
      setSending(false);
      setInvalid(true);
    }
    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue);
    if (!isValidEmail) {
      setSending(false);
      email.current.focus();
      setInvalid(true);
      return;
    }
    setInvalid(false);
    exportPDF(emailValue);
  };
  return (
    <div className="mil-up">
      <div className="mil-center ">
        <span className="mil-suptitle mil-upper mil-up mil-mb-30">
          Odoslať plán na e-mail
        </span>
      </div>
      <div className="flex gap-2">
        <div
          className={cn(
            "flex items-center border px-4  w-full",
            invalid ? "border-red-300 animate-pulse" : "border-neutral-300"
          )}
        >
          <input
            ref={email}
            required
            type="email"
            placeholder="Váš e-mail"
            className="w-full text-2xl focus-within:outline-0  "
            defaultValue={name?.current?.value ?? name.current}
          />
        </div>
        <button type="button" className="mil-button" onClick={handleExportPlan}>
          {sending ? (
            <>
              {" "}
              {"Odosielam"}{" "}
              <ArrowPathIcon className="h-6 w-6 m-2 animate-spin" />
            </>
          ) : (
            <>
              {" "}
              {"Exportovať"} <PaperAirplaneIcon className="h-6 w-6 ms-2" />
            </>
          )}
        </button>
      </div>
    </div>
  );
};
