"use client";
import { handleOpenModal } from "@/store/features/modal/modalSlice";
import { editNamePlanByIdx } from "@/store/features/plans/localPlansSlice";
import { PaperAirplaneIcon } from "@heroicons/react/24/outline";
import React, { useRef } from "react";
import { useDispatch, useSelector } from "react-redux";

export const EditPlanInput = ({ idx }) => {
  const dispatch = useDispatch();
  const plans = useSelector((state) => state.localPlans.plans);
  const plan = plans.find((e, i) => i == idx);
  const name = useRef(
    plan?.name ?? `Plan #${idx + 1} – ${plan.cols}×${plan.rows} m`
  ); //  Plan #{idx + 1} – {plan.cols}×{plan.rows} m

  console.log(name.current);

  const handleUpdateName = () => {
    dispatch(
      editNamePlanByIdx({
        index: idx,
        name: name?.current?.value ?? name.current,
      })
    );
    dispatch(handleOpenModal(false));
  };

  return (
    <div className="mil-up">
      <div className="mil-center ">
        <span className="mil-suptitle mil-upper mil-up mil-mb-30">
          Zmena nazvu
        </span>
      </div>
      <div className="flex gap-2">
        <div className="flex items-center border px-4 border-neutral-300 w-full">
          <input
            ref={name}
            className="w-full text-2xl focus-within:outline-0  "
            defaultValue={name?.current?.value ?? name.current}
          />
        </div>
        <button type="button" className="mil-button" onClick={handleUpdateName}>
          {"Uložiť"} <PaperAirplaneIcon className="h-6 w-6 ms-2" />
        </button>
      </div>
    </div>
  );
};
