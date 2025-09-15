"use client";
import React, { useEffect, useState } from "react";
import { SelectMetrics } from "./SelectMetrics";
import { ArrowLeftIcon, ArrowRightIcon } from "@heroicons/react/24/outline";
import { CanvasVykres } from "./CanvasVykres";
import FloorPlanEditor from "./FloorPlanEditor";
import { LoacalPlans } from "./LoacalPlans";
import { cn } from "@/libs/utils";

function getCellSize(px, w) {
  if (px >= 1024) return 70 - w; // ≥ 1024 px   → 100 px
  if (px >= 768) return 50 - w; // 768-1023     → 80 px
  if (px >= 640) return 40 - w; // 640-767      → 64 px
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
    <div className="flex flex-col xl:flex-row items-center mil-p-120-90">
      <div className="mil-background-grid mil-softened" />

      {page === 1 && (
        <div
          className={cn(
            "flex justify-center ",
            page === 1 ? "w-full " : ""
          )}
        >
          <div className="w-1/2">
            <div className="mil-center mil-mb-120">
              <span className="mil-suptitle mil-upper mil-up mil-mb-30">
                Vyskladajte si svoj dom
              </span>
              <p className="text-sm/loose xl:text-lg/loose  mil-up ">
                Pomocou našej aplikácie si môžete vyskladať svoj dom presne
                podľa vašich predstáv. Vyberte si z našich projektov, alebo si
                navrhnite svoj vlastný. Naša aplikácia vám umožní prispôsobiť si
                každý detail vášho nového domova. Od výberu materiálov, cez
                rozloženie miestností.
              </p>
            </div>
          </div>
        </div>
      )}

      <div
        className={cn(
          "flex flex-col items-center text-center w-full",
          page === 1 ? " xl:items-start" : " justify-center "
        )}
      >
        <div className="mil-mb-40 w-full ">
          {page === 1 && (
            <SelectMetrics
              cols={cols}
              setCols={setCols}
              rows={rows}
              setRows={setRows}
            />
          )}
          {/* <div>{page === 2 && <CanvasVykres cols={cols} rows={rows} />}</div> */}
          <div className="overflow-auto ">
            {page === 2 && <FloorPlanEditor c={cols} r={rows} cs={cellSize} />}
          </div>
        </div>
        <div className="flex flex-col pt-6 gap-6">
          <LoacalPlans setPage={setPage} />

          <div className="flex  gap-1">
            {page > 1 && (
              <button
                type="button"
                className="mil-button"
                onClick={() => setPage(page - 1)}
                title="Je potrebné dodržať minimalnú velkosť pozemku 16m2"
              >
                <ArrowLeftIcon className="h-6 w-6 me-2" /> {"Späť"}
              </button>
            )}
            <button
              type="button"
              disabled={cols * rows < 15}
              className="mil-button"
              onClick={() => setPage(page + 1)}
            >
              {"Pokračovať"}
              <ArrowRightIcon className="ms-2 h-6 w-6 " />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
