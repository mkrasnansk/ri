"use client";

import { useState, useCallback, useEffect } from "react";
import { setFilter, clearFilter } from "@/store/features/filters/filtersSlice";
import { useDispatch } from "react-redux";
import { DateRangePicker } from "./calendar/DateRangePicker";

const FilterDropdownDatePicker = ({
  filterName,
  col,
  table,
  clear,
  setClear,
  defaultOptions,
  filterItemName,
}) => {
  const [value, setValue] = useState({
    from: !!defaultOptions?.min ? new Date(defaultOptions.min) : null,
    to: !!defaultOptions?.max ? new Date(defaultOptions.max) : null,
  });
  const dispatch = useDispatch();
  const handleFilter = useCallback(
    (startDate, endDate) => {
      const dMin = new Date(startDate).setHours(0, 0, 0, 0);
      const dMax = new Date(endDate).setHours(23, 59, 59, 999);
      table.getColumn(col).setFilterValue({ min: dMin, max: dMax });
      setClear(false);
      dispatch(
        setFilter({
          filterName: filterItemName,
          options: { min: dMin, max: dMax },
        })
      );
    },
    [col, table, setClear]
  );

  useEffect(() => {
    if (defaultOptions) {
      setValue({
        from: new Date(defaultOptions.min),
        to: new Date(defaultOptions.max),
      });

      table.getColumn(col).setFilterValue({
        min: defaultOptions.min,
        max: defaultOptions.max,
      });
      setClear(false);
    }
  }, [defaultOptions, col, table]);

  return (
    <div className="relative w-full sm:w-fit">
      <DateRangePicker
        value={value}
        onValueChange={setValue}
        onSave={handleFilter}
        isTable={true}
        clear={clear}
        filterName={filterName}
        filterItemName={filterItemName}
      />
    </div>
  );
};

export default FilterDropdownDatePicker;
