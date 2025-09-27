"use client";

import {
  handleOpenModal,
  handleTemplateModal,
} from "@/store/features/modal/modalSlice";
import dayjs from "dayjs";
import { useDispatch } from "react-redux";
import { CheckListDetailItem } from "./CheckListDetailItem";

const CheckItemsIsotope = ({ data, categories }) => {
  const dispatch = useDispatch();
  const handleShowDetail = (idx) => {
    dispatch(
      handleTemplateModal(() => (
        <div className="w-full md:w-[888px] p-4 ">
          <CheckListDetailItem data={data[idx]} />
        </div>
      ))
    );
    dispatch(handleOpenModal(true));
  };

  return (
    <>
      <div className=" mil-divider-lg mb-2"></div>
      <div className="row mil-team-grid">
        {data.map((item, i) => {
          return (
            <div
              className="mil-team-member col-sm-6 col-lg-3  mil-up cursor-pointer"
              key={`item-${i}`}
              onClick={() => handleShowDetail(i)}
            >
              <div className="max-h-[200px] px-2  max-w-full overflow-auto">
                {item.done ? (
                  <span className="mil-badge mil-bg-green-500 mil-text-white mil-mb-10">
                    Splnené
                  </span>
                ) : (
                  <span className="mil-badge mil-bg-red-500 mil-text-white mil-mb-10">
                    Nesplnené
                  </span>
                )}
                <p className="mil-dark-soft">
                  {dayjs(item.created_at).format("DD.MM.YYYY HH:mm")}
                </p>
                <div className="mil-upper text-lg/tight  font-semibold  ">
                  {item.sprava}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default CheckItemsIsotope;
