"use client";
import React, { useRef, useState } from "react";

export const SelectMetrics = ({ cols, setCols, rows, setRows }) => {
  const checkValid = (e, type) => {
    const value = parseInt(e.target.value, 10);
    if (value > 3 && value <= 25) {
      type === "rows" ? setRows(value) : setCols(value);
    } else if (e.target.value === "") {
      type === "rows" ? setRows(4) : setCols(4);
    } else {
      e.target.value = type === "rows" ? rows : cols;
    }

    if (Number.isNaN(value)) {
      e.target.value = type === "rows" ? rows : cols;
      type === "rows" ? setRows(4) : setCols(4);
    }
  };
  return (
    <div className="mil-up">
      <div>Rozmery</div>
      <div className="flex gap-2">
        <div className="flex items-center border">
          <input
            type="number"
            defaultValue={rows}
            className="w-16  p-2 "
            onChange={(e) => {
              checkValid(e, "rows");
            }}
            min={4}
            max={25}
          />
          <div className=" text-sm  pe-3">m</div>
        </div>
        <div className="flex items-center border">
          <input
            type="number"
            defaultValue={cols}
            className="w-16  p-2 "
            onChange={(e) => {
              checkValid(e, "cols");
            }}
            min={4}
            max={25}
          />
          <div className=" text-sm  pe-3">m</div>
        </div>
      </div>

      <div className="flex justify-center gap-2 mt-4 border-b pb-2 mb-2">
        {rows} x {cols}
      </div>
      <div className="relative font-semibold">
        {rows * cols} m<span className="absolute top-0 text-xs">2</span>
      </div>
    </div>
  );
};
