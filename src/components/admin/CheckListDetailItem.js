import dayjs from "dayjs";
import React from "react";

export const CheckListDetailItem = ({ data }) => {
  return (
    <div className="   mil-up ">
      <div className=" px-2  ">
        {data.done ? (
          <span className="mil-badge mil-bg-green-500 mil-text-white mil-mb-10">
            Splnené
          </span>
        ) : (
          <span className="mil-badge mil-bg-red-500 mil-text-white mil-mb-10">
            Nesplnené
          </span>
        )}
        <p className="mil-dark-soft">
          {dayjs(data.created_at).format("DD.MM.YYYY HH:mm")}
        </p>
        <div className="mil-upper text-lg/tight  font-semibold  ">
          {data.sprava}
        </div>
      </div>
    </div>
  );
};
