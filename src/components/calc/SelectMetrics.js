"use client";
import { setActivePlan } from "@/store/features/plans/localPlansSlice";
import React, { useEffect, useRef, useState } from "react";
import { useDispatch } from "react-redux";

export const SelectMetrics = ({ cols, setCols, rows, setRows }) => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(setActivePlan(null));
  }, []);

  const checkValid = (e, type) => {
    const value = parseInt(e.target.value, 10);
    // if (value > 3 && value <= 25) {
    //   type === "rows" ? setRows(value) : setCols(value);
    // } else if (e.target.value === "") {
    //   type === "rows" ? setRows(4) : setCols(4);
    // } else {
    //   e.target.value = type === "rows" ? rows : cols;
    // }

    type === "rows" ? setRows(value) : setCols(value);
    if (Number.isNaN(value)) {
      e.target.value = type === "rows" ? rows : cols;
      type === "rows" ? setRows(0) : setCols(0);
    }
  };
  return (
    <div className="mil-up flex flex-col items-center juce xl:items-start">
      <div>
        <div className="mil-center ">
          <span className="mil-suptitle mil-upper mil-up mil-mb-30">
            Rozmery domu
          </span>
        </div>
        <div className="flex gap-2">
          <div className="flex items-center border border-neutral-300">
            <input
              type="number"
              defaultValue={rows}
              className="w-32  p-4 text-2xl focus-within:outline-0  "
              onChange={(e) => {
                checkValid(e, "rows");
              }}
              min={0}
            />
            <div className=" text-sm  pe-3">m</div>
          </div>
          <div className="flex items-center border border-neutral-300">
            <input
              type="number"
              defaultValue={cols}
              className="w-32  p-4 text-2xl focus-within:outline-0 "
              onChange={(e) => {
                checkValid(e, "cols");
              }}
              min={0}
            />
            <div className=" text-sm  pe-3">m</div>
          </div>
        </div>

        <div className="flex justify-center gap-2 mt-4 border-b border-neutral-300 pb-2 mb-2">
          {rows} x {cols}
        </div>
        <div className="relative font-semibold">
          {rows * cols} m<span className="absolute top-0 text-xs">2</span>
        </div>
      </div>
    </div>
  );
};
