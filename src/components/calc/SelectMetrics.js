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
      <div className="flex flex-col gap-8">
        <div className="mil-center ">
          <span className="mil-suptitle mil-upper mil-up mil-mb-30">
            Rozmery domu
          </span>
        </div>
        <div className="flex gap-2 relative">
          <div className="flex  justify-center items-center absolute -left-4 h-full ">
            <div className=" border border-x-0 border-[#bcff00] w-[4px]  h-full " />
            <div className=" border border-r-0 border-[#bcff00] w-[5px] h-full  " />
          </div>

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
          <div className="flex items-center border border-neutral-300 relative">
            <div className="flex flex-col justify-center items-center absolute -top-4 w-full ">
              <div className=" border border-y-0 border-[#bcff00] h-[4px]  w-full " />
              <div className=" border border-b-0 border-[#bcff00] h-[5px] w-full  " />
            </div>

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

        <div className="  flex flex-col items-center justify-center  relative">
          <div className="flex flex-col justify-center items-center absolute -top-1 w-full ">
            <div className=" border border-y-0 border-[#bcff00] h-[4px] w-full  " />
            <div className=" border border-b-0 border-[#bcff00] h-[5px] w-full  " />
          </div>
          <div className="flex flex-col justify-center items-center absolute -bottom-1 w-full ">
            <div className=" border border-y-0 border-[#bcff00] h-[4px] w-full  " />
            <div className=" border border-b-0 border-[#bcff00] h-[5px] w-full  " />
          </div>
          <div className="flex  justify-center items-center absolute -left-1 h-full ">
            <div className=" border border-x-0 border-[#bcff00] w-[4px]  h-full " />
            <div className=" border border-r-0 border-[#bcff00] w-[5px] h-full  " />
          </div>
          <div className="flex  justify-center items-center absolute -right-1 h-full ">
            <div className=" border border-x-0 border-[#bcff00] w-[4px]  h-full " />
            <div className=" border border-r-0 border-[#bcff00] w-[5px] h-full  " />
          </div>
          <div className="relative font-semibold  w-fit p-1 px-3 ">
            {rows * cols} m<span className="absolute top-2 text-xs">2</span>
          </div>
        </div>
      </div>
    </div>
  );
};
