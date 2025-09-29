"use client";
import { saveNewPlan } from "@/actions/db/insert/saveNewPlan";
import {
  handleOpenModal,
  handleTemplateModal,
} from "@/store/features/modal/modalSlice";
import {
  removePlanByIdx,
  setActivePlan,
} from "@/store/features/plans/localPlansSlice";
import {
  CloudArrowDownIcon,
  PencilIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { useSession } from "next-auth/react";
import { useDispatch, useSelector } from "react-redux";
import { EditPlanInput } from "./modal/EditPlanInput";

/** Náhľad – jednoduché SVG stien v mierke max 200px */
export const PlanPreview = ({ plan }) => {
  const { rows, cols, cellSize, walls } = plan;

  const W = cols * cellSize;
  const H = rows * cellSize;
  const scale = 100 / Math.max(W, H); // zmestí sa do 200px hranice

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
};

export const LoacalPlans = ({ setPage }) => {
  const plans = useSelector((state) => state.localPlans.plans);
  const dispatch = useDispatch();

  const { data: session } = useSession();


  const handleOpen = (idx) => {
    dispatch(
      setActivePlan({
        id: plans[idx].createdAt,
        name: plans[idx].createdAt,
        height_m: plans[idx].rows,
        width_m: plans[idx].cols,
        cell_size: plans[idx].cellSize,
        created_at: new Date(plans[idx].createdAt),
        walls: plans[idx].walls,
      })
    ); // ← v slice si pridaj túto action
    setPage(2);
  };

  const savePlanDefault = (idx) => {
    const plan = plans.find((e, i) => i == idx);

    saveNewPlan(plan);
  };

  const handleRemove = (idx) => {
    setPage(1);
    dispatch(removePlanByIdx(idx));
  };

  const handleEdit = (idx) => {
    dispatch(
      handleTemplateModal(() => (
        <div className="w-full md:w-[888px] p-4 ">
          <EditPlanInput idx={idx} />
        </div>
      ))
    );
    dispatch(handleOpenModal(true));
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
            className="text-gray-300 transition  hover:text-[#6e7c46] cursor-pointer"
          >
            <PlanPreview plan={plan} />
            <div className="mt-2 text-sm   ">
              {plan?.name ?? `Plan #${idx + 1} – ${plan.cols}×${plan.rows} m`}
            </div>
          </button>
          <div className=" flex gap-4">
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
            {!!session && session.role === 34 && (
              <button
                type="button"
                className="text-center text-purple-500 hover:text-purple-800 cursor-pointer"
                onClick={() => savePlanDefault(idx)}
              >
                <CloudArrowDownIcon className=" w-5 h-5" />
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};
