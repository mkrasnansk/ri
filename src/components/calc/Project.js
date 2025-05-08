"use client";
import React, { useState } from "react";
import { SelectMetrics } from "./SelectMetrics";
import { ArrowLeftIcon, ArrowRightIcon } from "@heroicons/react/24/outline";
import { CanvasVykres } from "./CanvasVykres";
import FloorPlanEditor from "./FloorPlanEditor";

export const Project = () => {
  const [page, setPage] = useState(1);
  const [cols, setCols] = useState(8);
  const [rows, setRows] = useState(8);
  return (
    <div className="flex flex-col gap-6">
      <div>
        {page === 1 && (
          <SelectMetrics
            cols={cols}
            setCols={setCols}
            rows={rows}
            setRows={setRows}
          />
        )}
      </div>
      {/* <div>{page === 2 && <CanvasVykres cols={cols} rows={rows} />}</div> */}
      <div>{page === 2 && <FloorPlanEditor cols={cols} rows={rows} />}</div>
      <div className="flex justify-center gap-1">
        {page > 1 && (
          <button
            type="button"
            className="mil-button"
            onClick={() => setPage(page - 1)}
          >
            <ArrowLeftIcon className="h-6 w-6 " />
          </button>
        )}
        <button
          type="button"
          className="mil-button"
          onClick={() => setPage(page + 1)}
        >
          <ArrowRightIcon className="h-6 w-6 " />
        </button>
      </div>
    </div>
  );
};
