"use client";

import { useEffect, useState } from "react";
import {
  SelectContent,
  Select,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../form/Select";
import TablePaginationBox from "./TablePaginationBox";
import { useDispatch, useSelector } from "react-redux";
import {
  getCachedPagination,
  setPagination,
} from "@/store/features/sorts/paginationSlice";

export default function DataTablePagination({
  table,
  totalRecords,
  tableName,
}) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const dispatch = useDispatch();
  let initialPagination = useSelector((state) =>
    getCachedPagination(state, tableName)
  );

  useEffect(() => {
    dispatch(
      setPagination({
        tableName: tableName,
        options: {
          pageIndex: selectedIndex,
          pageSize: initialPagination?.pageSize ?? 15,
        },
      })
    );
  }, [selectedIndex]);

  const handleChangeRowCount = (val) => {
    table.setPageSize(Number(val));
    dispatch(
      setPagination({
        tableName: tableName,
        options: {
          pageIndex: selectedIndex,
          pageSize: val,
        },
      })
    );
  };

  return (
    <div className="flex flex-col items-center justify-between flex-1 gap-4  py-4 rounded-b-lg md:gap-0 md:flex-row ">
      <div className="items-center hidden gap-2 md:flex px-6">
        <span className="text-sm text-basic-intense ps-3">Zobraziť</span>
        <Select
          defaultValue={`${table.getState().pagination.pageSize}`}
          onValueChange={(value) => {
            // table.setPageSize(Number(value));
            handleChangeRowCount(Number(value));
          }}
        >
          <SelectTrigger className="gap-2 py-2 px-3 border border-borders-basic-subdued bg-transparent w-fit h-fit ">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="min-w-fit">
            {[15, 30, 50, 100].map((page, index) => (
              <SelectItem key={index} value={page.toString()}>
                <span className="text-texts-on-basic-white-intense">
                  {page}
                </span>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <span className="text-sm/[18px] font-inter text-texts-basic-base">
          (spolu {totalRecords} záznamov)
        </span>
      </div>
      <TablePaginationBox
        table={table}
        selectedIndex={selectedIndex}
        setSelectedIndex={setSelectedIndex}
      />
      <div className="flex-row items-center hidden md:flex gap-x-2 pe-4">
        <p className="font-inter font-normal text-sm/[18px] text-texts-basic-dim">
          Ísť na stránku
        </p>
        <input
          type="number"
          className="ps-2 w-16 h-8 border rounded-md border-borders-basic-subdued bg-transparent font-inter text-sm/[18px] font-normal text-basic-base no-spin"
          value={selectedIndex + 1}
          onChange={(e) => {
            let page = Number(e.target.value) - 1;
            if (
              e.target.value === null ||
              e.target.value === "" ||
              Number(e.target.value) < 0
            ) {
              table.reset();
            }

            if (page >= table.getPageCount()) {
              page = Number(table.getPageCount()) - 1;
              e.target.value = Number(table.getPageCount());
            }

            setSelectedIndex(page);
          }}
        ></input>
      </div>
    </div>
  );
}
