"use client";
import React, { useEffect, useState } from "react";
import { SelectMetrics } from "./SelectMetrics";
import { ArrowLeftIcon, ArrowRightIcon } from "@heroicons/react/24/outline";
import { CanvasVykres } from "./CanvasVykres";
import FloorPlanEditor from "./FloorPlanEditor";
import { LoacalPlans } from "./LoacalPlans";

function getCellSize(px, w) {
  console.log(w);

  if (px >= 1024) return 70; // ≥ 1024 px   → 100 px
  if (px >= 768) return 50; // 768-1023     → 80 px
  if (px >= 640) return 40; // 640-767      → 64 px
  return 29 - w / 3; // < 640        → 48 px
}

export const Project = () => {
  const [page, setPage] = useState(1);
  const [cols, setCols] = useState(8);
  const [rows, setRows] = useState(8);

  const [cellSize, setCellSize] = useState(() =>
    typeof window === "undefined" ? 48 : getCellSize(window.innerWidth, cols)
  );

  /* pri zmene šírky okna prepočítať */
  useEffect(() => {
    const handler = () => setCellSize(getCellSize(window.innerWidth, cols));
    handler(); // init
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, [cols]);

  /* --- switch-case mapovanie --- */

  return (
    <div className="mil-center mil-mb-90">
      <div className="flex flex-col gap-6 mil-mt-60">
        <div>
          {page === 1 && (
            <div className="flex justify-center">
              <SelectMetrics
                cols={cols}
                setCols={setCols}
                rows={rows}
                setRows={setRows}
              />
            </div>
          )}
        </div>
        {/* <div>{page === 2 && <CanvasVykres cols={cols} rows={rows} />}</div> */}
        <div>
          {page === 2 && <FloorPlanEditor c={cols} r={rows} cs={cellSize} />}
        </div>
      </div>
      <div className="flex flex-col gap-6">
        <LoacalPlans setPage={setPage} />

        <div className="flex justify-center gap-1">
          {page > 1 && (
            <button
              type="button"
              className="mil-button"
              onClick={() => setPage(page - 1)}
            >
              <ArrowLeftIcon className="h-6 w-6 me-2" /> {"Späť"}
            </button>
          )}
          <button
            type="button"
            className="mil-button"
            onClick={() => setPage(page + 1)}
          >
            {"Pokračovať"}
            <ArrowRightIcon className="ms-2 h-6 w-6 " />
          </button>
        </div>
      </div>
    </div>
  );
};
