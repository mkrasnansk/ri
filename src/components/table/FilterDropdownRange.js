"use client";

import {
  useEffect,
  useRef,
  useState,
  useCallback,
  useMemo,
  forwardRef,
} from "react";
import { ChevronDownIcon, ChevronUpIcon } from "@heroicons/react/20/solid";
import { Checkbox } from "../form/Checkbox";
import { Label } from "../form/Label";
import { clearFilter, setFilter } from "@/store/features/filters/filtersSlice";
import { useDispatch } from "react-redux";
import TooltipUi from "../TooltipUi";
import { ButtonDefault } from "../ButtonDefault";

const FilterDropdownRange = ({
  filterName,
  filterOptions,
  col,
  table,
  clear,
  setClear,
  defaultOptions,
  filterItemName,
  filterTooltip,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [min, setMin] = useState(-1);
  const [max, setMax] = useState(Infinity);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const dropdownRef = useRef(null);
  const dispatch = useDispatch();

  const options = useMemo(
    () => defaultOptions ?? { min: -1, max: Infinity },
    [defaultOptions]
  );

  const defaultRangeIndex = useMemo(
    () =>
      filterOptions.length > 0
        ? filterOptions.ranges.findIndex(
            (range) => range.min === options.min && range.max === options.max
          )
        : -1,
    [filterOptions.ranges, options.min, options.max]
  );

  useEffect(() => {
    if (defaultOptions) {
      setMin(defaultOptions.min);
      setMax(defaultOptions.max);

      setSelectedIndex(defaultRangeIndex);

      table.getColumn(col).setFilterValue({
        min: defaultOptions.min,
        max: defaultOptions.max,
      });

      setClear(false);
    }
  }, [defaultOptions, col, table, defaultRangeIndex]);

  const handleFilter = useCallback(() => {
    setIsOpen(false);

    table.getColumn(col).setFilterValue({ min, max });
    dispatch(
      setFilter({
        filterName: filterItemName,
        options: { min: min ?? 0, max: max ?? Infinity },
      })
    );
    setClear(false);
  }, [min, max, col, table, setClear]);

  const handleCheckBoxRange = useCallback((e, min, max, index) => {
    if (e) {
      setMin(min);
      setMax(max);
      setSelectedIndex(index);
    } else {
      setMin(-1);
      setMax(Infinity);
      setSelectedIndex(-1);
    }
  }, []);

  const handleClickOutside = useCallback((event) => {
    if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
      setIsOpen(false);
    }
  }, []);

  useEffect(() => {
    if (clear && (min !== -1 || max !== Infinity || selectedIndex !== -1)) {
      setMin(-1);
      setMax(Infinity);
      setSelectedIndex(-1);
      dispatch(
        clearFilter({
          filterName: filterItemName,
        })
      );
    }
  }, [clear]);

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [handleClickOutside]);

  const createText = useCallback(() => {
    if (!defaultOptions) {
      return;
    }
    if (
      defaultOptions.min === -1 &&
      (defaultOptions.max === Infinity || defaultOptions.max === null)
    )
      return `: 0 "filters.andMore"`;
    if (defaultOptions.min === -1)
      return `0 - ${
        defaultOptions?.max && defaultOptions?.max.toLocaleString("fr-FR")
      }`;
    if (defaultOptions.max === Infinity || defaultOptions.max === null)
      return `: ${defaultOptions?.min.toLocaleString(
        "fr-FR"
      )} ${"filters.andMore"}`;
    if (defaultOptions.max === "All")
      return `${"filters.onAllEventsFilter"} (${defaultOptions?.min.toLocaleString(
        "fr-FR"
      )})`;
    return `: ${defaultOptions.min.toLocaleString(
      "fr-FR"
    )} - ${defaultOptions.max.toLocaleString("fr-FR")}`;
  }, [defaultOptions]);

  const handleClose = () => {
    setMin(-1);
    setMax(Infinity);
    setSelectedIndex(-1);
    setIsOpen(false);
    table.getColumn(col).setFilterValue(undefined);
    dispatch(
      clearFilter({
        filterName: filterItemName,
      })
    );
  };

  return (
    <div className="relative w-full sm:w-fit" ref={dropdownRef}>
      <div
        className="flex items-center justify-center px-1 border rounded-md border-borders-basic-subdued hover:cursor-pointer sm:justify-start"
        onClick={() => setIsOpen(!isOpen)}
      >
        <ButtonDefault
          className="flex text-sm font-semibold font-inter bg-backgrounds-primary text-texts-on-basic-white-base py-[7px] leading-4.5 px-1 pr-0"
          name={`${filterName}`}
        />
        <p className="text-sm/[18px] font-bold font-inter text-texts-intense sm:whitespace-nowrap leading-4.5">
          {createText()}
        </p>
        {isOpen ? (
          <ChevronUpIcon className="w-4 h-4 mx-1 text-icons-basic-base" />
        ) : (
          <ChevronDownIcon className="w-4 h-4 mx-1 text-icons-basic-base" />
        )}
      </div>

      {isOpen && (
        <div className="absolute z-50 flex flex-col gap-2 px-4 py-2 transition-all border rounded-md shadow-md bg-backgrounds-primary min-w-36 top-10 border-borders-basic-subdued">
          <TooltipUi
            message={filterTooltip}
            direction="right"
            defaultOpen={!!filterTooltip}
            blocked={!filterTooltip}
          >
            <div className="flex flex-row px-1 py-1 gap-x-1">
              <input
                type="text"
                className="border rounded-md w-[94px] h-9 border-borders-basic-subdued bg-surfaces-basic-white"
                onChange={(e) => {
                  const value = Number(e.target.value);
                  if (value >= 0 && !!e.target.value) {
                    setMin(value);
                    setSelectedIndex(-1);
                  } else {
                    setMin(-1);
                  }
                }}
                placeholder={`${"filters.from"}:`}
                value={min < 0 ? "" : min}
              />

              <input
                type="text"
                className="border rounded-md w-[94px] h-9 border-borders-basic-subdued bg-surfaces-basic-white"
                onChange={(e) => {
                  const value = Number(e.target.value);
                  if (!isNaN(value)) {
                    setMax(value);
                    setSelectedIndex(-1);
                  } else {
                    setMax(-1);
                  }
                }}
                placeholder={`${"filters.to"}:`}
                value={max === Infinity ? "" : max <= 0 ? "" : max}
              />
            </div>
          </TooltipUi>
          <div className="flex flex-col space-y-2 text-texts-on-basic-white-base">
            {filterOptions.ranges &&
              filterOptions.ranges.map((range, index) => (
                <div className="flex flex-row px-0.5 py-1 gap-x-3" key={index}>
                  <Checkbox
                    id={index}
                    onCheckedChange={(e) =>
                      handleCheckBoxRange(e, range.min, range.max, index)
                    }
                    checked={index === selectedIndex}
                  />
                  <Label htmlFor={index}>{`${
                    range.max === "All" ? "" : range.min.toLocaleString("fr-FR")
                  } ${
                    range.max === Infinity
                      ? `${"filters.andMore"}`
                      : range.max === "All"
                      ? `${"filters.onAllEventsFilter"} (${range.min})`
                      : "- " + range.max.toLocaleString("fr-FR")
                  }`}</Label>
                </div>
              ))}
          </div>
          <div className="flex flex-row justify-between gap-x-[6px] py-2">
            <ButtonDefault
              name={"table.cancel"}
              className="text-sm font-semibold border text-basic-intense rounded-md bg-surfaces-basic-white border-borders-basic-subdued py-[7px] px-2 w-[91px] h-9"
              press={handleClose}
            />
            <ButtonDefault
              name={"table.filter"}
              className="text-sm font-semibold border rounded-md bg-surfaces-basic-intense text-backgrounds-primary border-borders-basic-subdued py-[7px] px-2 w-[91px] h-9"
              press={handleFilter}
              disabled={min < 0}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default FilterDropdownRange;
