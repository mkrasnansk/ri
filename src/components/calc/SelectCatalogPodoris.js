"use client";
import { getDefaultPlans } from "@/actions/db/get/getDefaultPlans";
import React, { useEffect, useState } from "react";
import { PlanPreview } from "./LoacalPlans";
import { useDispatch } from "react-redux";
import { setActivePlan } from "@/store/features/plans/localPlansSlice";

export const SelectCatalogPodoris = () => {
  const [defaultPlans, setDefaultPlans] = useState([]);
  const dispatch = useDispatch();

  const handleOpen = (idx) => {
    dispatch(setActivePlan(defaultPlans[idx])); // ← v slice si pridaj túto action
    // setPage(2);
  };

  useEffect(() => {
    getDefaultPlans()
      .then((plans) => {
        if (plans.status === 200) {
          setDefaultPlans(plans.data);
        }
      })
      .catch((err) => console.log(err, "ERR GET DEF PLANS"));
  }, []);

  if (!defaultPlans.length)
    return (
      <div className="mil-center mil-mb-90">
        <span className="mil-suptitle mil-upper mil-up mil-mb-30">
          Náš katalóg je prázdny
        </span>
      </div>
    );

  return (
    <div className="flex flex-wrap gap-6 ">
      {defaultPlans.map((plan, idx) => (
        <div key={idx} className="flex flex-col justify-end items-center">
          <button
            onClick={() => handleOpen(idx)}
            className="text-gray-300 transition  hover:text-[#6e7c46] cursor-pointer"
          >
            <PlanPreview
              plan={{
                cellSize: plan.cell_size,
                walls: plan.walls,
                rows: plan.height_m,
                cols: plan.width_m,
              }}
            />
            <div className="mt-2 text-sm   ">
              {plan?.name ??
                `Plan #${idx + 1} – ${plan.p_width}×${plan.height_m} m`}
            </div>
          </button>
          {/* <div className=" flex gap-4">
            <button
              type="button"
              className="text-center text-green-600 hover:text-green-800 cursor-pointer"
              onClick={() => handleEdit(idx)}
            >
              <PencilIcon className=" w-4 h-4" />
            </button>
            <button
              type="button"
              className="text-center text-red-400 hover:text-red-800 cursor-pointer"
              onClick={() => handleRemove(idx)}
            >
              <XMarkIcon className=" w-5 h-5" />
            </button>
            <button
              type="button"
              className="text-center text-purple-500 hover:text-purple-800 cursor-pointer"
              onClick={() => savePlanDefault(idx)}
            >
              <CloudArrowDownIcon className=" w-5 h-5" />
            </button>
          </div> */}
        </div>
      ))}
    </div>
  );
};
