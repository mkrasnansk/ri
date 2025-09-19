import React from "react";

export const StepsInfo = () => {
  return (
    <div className="flex items-start justify-start w-1/2 gap-2 ">
      <div className="flex  gap-2 w-1/3">
        <img
          src="/img/icons/select.svg"
          alt="Eraser Icon"
          className="size-10"
        />
        <div className="text-sm/snug">1.</div>
        <div className="text-sm/snug w-[200px]">
          Klikni na editor, bod sa automaticky prichytí.
        </div>
      </div>
      <div className="flex gap-2 w-1/3">
        <img src="/img/icons/move.svg" alt="Eraser Icon" className="size-10" />
        <div className="text-sm/snug">2.</div>
        <div className="text-sm/snug w-[200px]">
          Potiahni a kliknutím ukonči priečku.
        </div>
      </div>
      <div className="flex gap-2 w-1/3">
        <img
          src="/img/icons/erasesvg.svg"
          alt="Eraser Icon"
          className="size-10"
        />
        <div className="text-sm/snug">3.</div>
        <div className="text-sm/snug w-[200px]">
          Pomocou ESC môžeš prepínať mazanie alebo ukončiť vytváranie priečky.
        </div>
      </div>
    </div>
  );
};
