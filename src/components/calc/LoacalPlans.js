"use client";
import {
  removePlanByIdx,
  setActivePlan,
} from "@/store/features/plans/localPlansSlice";
import { XMarkIcon } from "@heroicons/react/24/outline";
import { useRouter } from "next/navigation";
import React from "react";
import { useDispatch, useSelector } from "react-redux";

/** Náhľad – jednoduché SVG stien v mierke max 200px */
function PlanPreview({ plan }) {
  const { rows, cols, cellSize, walls } = plan;

  const W = cols * cellSize;
  const H = rows * cellSize;
  const scale = 200 / Math.max(W, H); // zmestí sa do 200px hranice

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      width={W * scale}
      height={H * scale}
      style={{ border: "1px solid #ccc", background: "#fafafa" }}
    >
      {walls.map((w) => (
        <line
          key={w.id}
          x1={w.x1}
          y1={w.y1}
          x2={w.x2}
          y2={w.y2}
          stroke="#000"
          strokeWidth={cellSize * 0.15}
          strokeLinecap="square"
        />
      ))}
    </svg>
  );
}

export const LoacalPlans = ({ setPage }) => {
  const plans = useSelector((state) => state.localPlans.plans);
  const dispatch = useDispatch();
  const router = useRouter();

  const handleOpen = (idx) => {
    dispatch(setActivePlan(idx)); // ← v slice si pridaj túto action
    setPage(2);
  };

  const handleRemove = (idx) => {
    setPage(1);
    dispatch(removePlanByIdx(idx));
  };

  if (!plans.length)
    return (
      <div className="mil-center mil-mb-90">
        <span className="mil-suptitle mil-upper mil-up mil-mb-30">
          Zatiaľ nemate uložené žiadne projekty
        </span>
      </div>
    );

  return (
    <div className="flex flex-wrap gap-6 ">
      {plans.map((plan, idx) => (
        <div key={idx} className="flex flex-col justify-end items-center">
          <button
            onClick={() => handleOpen(idx)}
            className="text-gray-300 transition  hover:text-[#6e7c46]"
          >
            <PlanPreview plan={plan} />
            <div className="mt-2 text-sm   ">
              Plan #{idx + 1} – {plan.cols}×{plan.rows} m
            </div>
          </button>
          <button
            type="button"
            className="text-center"
            onClick={() => handleRemove(idx)}
          >
            <XMarkIcon className="text-red-400 w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  );
};
