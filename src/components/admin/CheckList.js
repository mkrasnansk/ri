"use client";

import { getCheckList } from "@/actions/db/get/getCheckList";
import dayjs from "dayjs";
import { useEffect, useState } from "react";
import { DividerText } from "../DividerText";
import CheckItemsIsotope from "./CheckItemsIsotope";
import { ScrollAnimation } from "../common/ScrollAnimation";
import { ScrollWraper } from "../sections/ScrollWraper";

export const CheckList = () => {
  const [checkList, setCheckList] = useState([]);

  useEffect(() => {
    ScrollAnimation();
  }, []);

  useEffect(() => {
    getCheckList().then((res) => {
      setCheckList(res);
    });
  }, []);

  return (
    <ScrollWraper>
      <div className="px-2 w-full  ">
        <div className="container">
          <div className="mil-banner-content">
            <div className="">
              <span
                className="mil-suptitle mil-upper mil-light mil-up mil-mb-30"
                dangerouslySetInnerHTML={{ __html: "Zoznam kontrolných bodov" }}
              />
            </div>
          </div>
        </div>
        <section>
          <div className="container ">
            {!!checkList?.length && (
              <CheckItemsIsotope data={checkList} categories={[]} />
            )}
          </div>
        </section>
      </div>
    </ScrollWraper>
  );
};
