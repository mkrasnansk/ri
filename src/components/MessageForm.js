"use client";
import { messageForDev } from "@/actions/db/insert/messageForDev";
import { cn } from "@/libs/utils";
import {
  ChatBubbleBottomCenterTextIcon,
  CheckIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { usePathname } from "next/navigation";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { DotToAdmin } from "./DotToAdmin";

export const MessageForm = ({ subtitleOffset = 1 }) => {
  const pathname = usePathname();
  const [openMessenger, setOpenMessenger] = useState(false);
  const [sended, setSended] = useState(false);
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    messageForDev({ url: pathname, message: data.message })
      .then((e) => {
        if (e.status === 200) {
          setValue("message", "");
          setSended(true);
          setOpenMessenger(false);
        }
      })
      .catch((er) => {
        console.log(er, "errr");
      });
  };

  return openMessenger ? (
    <form
      onSubmit={handleSubmit(onSubmit)}
      id="contactForm"
      className={cn(
        "bg-neutral-300 p-4 rounded",
        subtitleOffset
          ? "mil-mt-suptitle-offset mil-mb-90 cform"
          : "mil-mb-90 cform"
      )}
    >
      <div className="row gap-2">
        <DotToAdmin cb={setOpenMessenger} />
        <div className="col-lg-12">
          <div className="mil-input-frame mil-dark-input mil-up mil-mb-30">
            <div className="flex justify-end">
              <div className="text-end bg-neutral-50 px-2">{pathname}</div>
            </div>
            <label className="mil-upper">
              <span>Správa pre programatora</span>
              <span className="mil-required">*</span>
            </label>
            <textarea
              {...register("message", { required: true })}
              name="message"
              placeholder="Sem môžete písať svoje požiadavky alebo postrehy, budú zapísané v databáze s url adresou"
              className="bg-neutral-100 "
              onChange={() => setSended(false)}
            />
            <div>{watch("message")?.length || 0} / 500</div>
          </div>
          {errors.message && (
            <span className="col-lg-12  mil-required">Správa je povinná</span>
          )}
        </div>

        <div className="col-lg-12 flex items-center justify-between">
          <button type="submit" className="mil-button mil-up">
            Odoslat pripomienku
          </button>
          <button
            type="button"
            onClick={() => setOpenMessenger(false)}
            className="cursor-pointer"
          >
            <XMarkIcon className="size-10 text-black" />
          </button>
        </div>
      </div>
      <div
        className="form-status alert-success mil-mb-90"
        id="contactFormStatus"
        style={{ display: "none" }}
      />
    </form>
  ) : (
    <button
      type="button"
      onClick={setOpenMessenger}
      className="w-20 h-14 bg-neutral-950 rounded-full rounded-bl-none cursor-pointer "
    >
      {sended ? (
        <div className="flex justify-center">
          <CheckIcon className="text-[#bcff00] size-6" />
        </div>
      ) : (
        <div className="text-neutral-300 text-2xl">
          <span className="duration-1000 animate-[pulse_1.1s_infinite_1400ms]">
            .
          </span>
          <span className="duration-1000 animate-[pulse_1.2s_infinite_1400ms]">
            .
          </span>
          <span className="duration-1000 animate-[pulse_1.3s_infinite_1400ms]">
            .
          </span>
        </div>
      )}
    </button>
  );
};
