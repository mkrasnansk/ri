"use client";

import { useEffect, useRef, useState } from "react";
import { Label } from "../form/Label";
import { cn } from "@/libs/utils";
import { clearFilter, setFilter } from "@/store/features/filters/filtersSlice";
import { ChevronDownIcon, ChevronUpIcon } from "@heroicons/react/20/solid";
import { RadioGroup } from "radix-ui";
import { useDispatch } from "react-redux";
import { ButtonDefault } from "../ButtonDefault";

const CircleIcon = ({ count }) => (
  <div className="flex items-center justify-center w-4 h-4 text-center rounded-full bg-surfaces-basic-intense">
    <span className="text-xs font-semibold font-inter text-icons-on-basic-dim">
      {count}
    </span>
  </div>
);

const FilterRadioDropdown = ({
  filterName,
  filterOptions,
  col,
  table,
  clear,
  setClear,
  defaultOptions,
  filterItemName,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState([]);
  const dropdownRef = useRef(null);
  const dispatch = useDispatch();

  const handleCheckboxChange = (option) => {
    setSelected([option.value]);
    // if (checked) {
    // 	if (selected.includes(option)) {
    // 		return;
    // 	}
    // 	setSelected([option]);
    // } else {
    // 	setSelected(selected.filter((item) => item !== option));
    // }
  };

  const handleFilter = () => {
    if (!selected.length && !defaultOptions) {
      return;
    }
    if (!selected.length) {
      setClear(true);
      table.getColumn(col).setFilterValue(undefined);
      dispatch(
        clearFilter({
          filterName: filterItemName,
        })
      );
    } else {
      table.getColumn(col).setFilterValue(selected);
      setClear(false);
    }

    setIsOpen(false);
    dispatch(
      setFilter({
        filterName: filterItemName,
        options: selected,
      })
    );
  };

  useEffect(() => {
    if (defaultOptions && !!defaultOptions.length) {
      setSelected(defaultOptions);
      table.getColumn(col).setFilterValue(defaultOptions);
      setClear(false);
    }
  }, [defaultOptions, col, table]);

  useEffect(() => {
    if (clear && selected.length > 0) {
      setSelected([]);
      dispatch(
        clearFilter({
          filterName: filterItemName,
        })
      );
    }
  }, [clear]);

  const handleClose = () => {
    setSelected([]);
    table.getColumn(col).setFilterValue(undefined);
    dispatch(
      setFilter({
        filterName: filterItemName,
        options: [],
      })
    );
    setIsOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  if (!!filterOptions?.length === 0) {
    return;
  }

  return (
    <>
      <div className="relative w-full sm:w-fit " ref={dropdownRef}>
        <div
          className="flex items-center justify-center px-1 border rounded-md cursor-pointer border-borders-basic-subdued bg-backgrounds-primary sm:justify-start"
          onClick={() => setIsOpen(!isOpen)}
        >
          <ButtonDefault
            className="text-sm/[18px] font-inter font-semibold bg-backgrounds-primary text-texts-on-basic-white-base py-[7px] px-1 leading-4.5"
            name={filterName}
          />
          {defaultOptions?.length > 0 ? (
            <div className="ms-1.5">
              <CircleIcon count={defaultOptions.length} />
            </div>
          ) : isOpen ? (
            <ChevronUpIcon className="w-4 h-4 ms-1.5 text-icons-basic-base" />
          ) : (
            <ChevronDownIcon className="w-4 h-4 ms-1.5 text-icons-basic-base" />
          )}
        </div>

        {isOpen && (
          <div className="absolute top-10 shadow-md   border border-borders-basic-subdued rounded-md py-2   bg-backgrounds-primary   min-w-[200px] z-50">
            <RadioGroup.Root
              className="flex flex-row justify-start space-x-6"
              defaultValue={selected}
            >
              <div className="w-full px-4  flex flex-col gap-2  transition-all   overflow-y-auto max-h-[300px] ">
                {filterOptions?.map((option, index) => (
                  <div
                    className="flex flex-row px-0.5 py-1 gap-x-3"
                    key={index}
                  >
                    <RadioGroup.Item
                      id={option.value}
                      onClick={(e) => handleCheckboxChange(e.target)}
                      className="bg-white w-[20px] h-[20px] rounded-full border border-borders-basic-subdued focus:shadow-black outline-none cursor-pointer data-[state=checked]:border-surfaces-basic-dim data-[state=checked]:border-[7px] data-[state=checked]:bg-icons-on-basic-intense"
                      checked={selected.some((item) => item === option.value)}
                      value={option.value}
                    >
                      <RadioGroup.Indicator className="relative flex items-center justify-center w-full h-full" />
                    </RadioGroup.Item>
                    <Label
                      htmlFor={option.value}
                      className="text-texts-on-basic-white-base text-nowrap"
                    >
                      {option.label}
                    </Label>
                  </div>
                ))}
              </div>
            </RadioGroup.Root>
            <div className="border-t py-1" />
            <div>
              {!!filterOptions?.length > 0 && (
                <div className=" mt-9   w-full ">
                  <div className="absolute bottom-0 px-4  py-2  flex justify-between gap-2   ">
                    <ButtonDefault
                      name={"table.cancel"}
                      className="text-sm font-semibold border text-texts-on-basic-white-base rounded-md bg-surfaces-basic-white border-borders-basic-subdued py-[7px] leading-4.5"
                      press={handleClose}
                    />
                    <ButtonDefault
                      disabled={!selected.length && !defaultOptions}
                      name={"table.filter"}
                      className={cn(
                        "text-sm font-semibold border rounded-md bg-surfaces-basic-intense border-surfaces-basic-intense text-texts-on-basic-intense-base py-[7px] leading-4.5",
                        !selected.length ? "disabled" : ""
                      )}
                      press={handleFilter}
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default FilterRadioDropdown;
