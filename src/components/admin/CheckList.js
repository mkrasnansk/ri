"use client";

import { getCheckList } from "@/actions/db/get/getCheckList";
import dayjs from "dayjs";
import { useEffect, useState } from "react";
import { DividerText } from "../DividerText";

export const CheckList = () => {
  const [checkList, setCheckList] = useState([]);

  useEffect(() => {
    getCheckList().then((res) => {
      setCheckList(res);
    });
  }, []);

  return (
    <div className="px-2 md:max-w-2/3 lg:max-w-1/2  ">
      {checkList.map((item, index) => (
        <div key={index}>
          {/* <DividerButtons /> */}
          <div className="mil-checbox-frame mil-dark-input mil-up ">
            <input
              className="mil-checkbox"
              id={item.id}
              type="checkbox"
              value="value"
              disabled
              checked={!!item.done}
            />
            <label htmlFor="checkbox-1" className="mil-text-xs">
              {item.sprava}
            </label>
          </div>
          <DividerText
            text={dayjs(item.created_at).format("DD.MM.YYYY HH:mm")}
          />
        </div>
      ))}
    </div>
  );
};
