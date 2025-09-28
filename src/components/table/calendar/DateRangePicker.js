"use client";

import { Popover, PopoverContent, PopoverTrigger } from "@/components/Popover";
import { DateTimePicker } from "./Calendar";
import { CalendarIcon, ChevronRightIcon } from "@heroicons/react/24/outline";
import dayjs from "dayjs";
import {
  startOfWeek,
  endOfWeek,
  subDays,
  startOfMonth,
  endOfMonth,
  startOfYear,
  endOfYear,
} from "date-fns";
import { useEffect, useState } from "react";
import { enUS, cs, sk } from "date-fns/locale";
import { cn, transformLocaleString } from "@/libs/utils";
import { useDispatch } from "react-redux";
import { clearFilter } from "@/store/features/filters/filtersSlice";
import toast from "react-hot-toast";
import { Button } from "@/components/Button";
import { ButtonDefault } from "@/components/ButtonDefault";
import ToastNotification from "@/components/ToastNotification";

const DateRanges = ({ t, setStartDate, setEndDate }) => {
  const today = new Date();
  const handleSetRange = (start, end) => {
    setStartDate(start);
    setEndDate(end);
  };
  const ranges = [
    { label: "today", start: today, end: today },
    { label: "yesterday", start: subDays(today, 1), end: subDays(today, 1) },
    {
      label: "thisWeek",
      start: startOfWeek(today, { weekStartsOn: 1 }),
      end: endOfWeek(today, { weekStartsOn: 1 }),
    },
    {
      label: "lastWeek",
      start: subDays(startOfWeek(today, { weekStartsOn: 1 }), 7),
      end: subDays(endOfWeek(today, { weekStartsOn: 1 }), 7),
    },
    { label: "last7days", start: subDays(today, 6), end: today },
    { label: "last30days", start: subDays(today, 30), end: today },
    {
      label: "thisMonth",
      start: startOfMonth(today),
      end: endOfMonth(today),
    },
    {
      label: "lastMonth",
      start: startOfMonth(subDays(today, today.getDate())),
      end: endOfMonth(subDays(today, today.getDate())),
    },
    { label: "thisYear", start: startOfYear(today), end: endOfYear(today) },
    {
      label: "lastYear",
      start: startOfYear(subDays(today, 365)),
      end: endOfYear(subDays(today, 365)),
    },
  ];
  return (
    <>
      <div className="items-center hidden p-3 md:flex">
        <div className="flex flex-col items-start gap-1 p-3 rounded bg-surfaces-basic-subdued">
          {!!ranges?.length > 0 &&
            ranges.map((range, index) => (
              <button
                type="button"
                key={range.label}
                onClick={() => handleSetRange(range.start, range.end)}
                className="flex items-center justify-between p-2 text-xs font-medium transition-all rounded hover:bg-surfaces-basic-dim hover:text-texts-on-basic-dim text-texts-on-basic-subdued-base w-44"
              >
                <span>{t(`datepicker.${range.label}`)}</span>
                <ChevronRightIcon className="size-4" />
              </button>
            ))}
        </div>
      </div>
    </>
  );
};

export const DateRangePicker = ({
  value,
  onValueChange,
  defaultValue,
  granularity = "day",
  mode = "range",
  isTable = false,
  onSave,
  clear,
  filterName,
  filterItemName,
  setPage = (e) => {},
}) => {
  // mode = range | single
  // documentation -> https://shadcnui-expansions.typeart.cc/docs/datetime-picker

  const t = useI18n();
  const dispatch = useDispatch();
  const currentLocaleString = useCurrentLocale();
  const [startDate, setStartDate] = useState(
    !!value?.startDate ? new Date(value?.startDate) : undefined
  );
  const [endDate, setEndDate] = useState(
    !!value?.endDate ? new Date(value?.endDate) : undefined
  );
  const [open, setOpen] = useState(false);

  const locale = transformLocaleString(currentLocaleString, cs, enUS, sk);

  const handleValueChange = () => {
    if (mode === "range") {
      if (startDate > endDate) {
        toast((x) => (
          <ToastNotification
            title={t("emailEditor.error")}
            message={t(`datepicker.wrongDates`)}
            t={x}
            state={"error"}
          />
        ));
        return;
      }
      onValueChange((prev) => {
        return {
          ...prev,
          startDate: startDate,
          endDate: endDate,
        };
      });
    }
    if (mode === "single") {
      onValueChange((prev) => {
        return startDate;
      });
    }
    if (!!onSave) {
      if (startDate > endDate) {
        toast((x) => (
          <ToastNotification
            title={t("emailEditor.error")}
            message={t(`datepicker.wrongDates`)}
            t={x}
            state={"error"}
          />
        ));
        return;
      }
      onSave(startDate, endDate);
    }
    setOpen(false);
  };

  useEffect(() => {
    if (!!value?.from) {
      setStartDate(new Date(value.from));
      setEndDate(new Date(value.to));
    }
  }, [value.from, value.to]);

  useEffect(() => {
    if (clear && !!startDate && !!endDate) {
      setStartDate(undefined);
      setEndDate(undefined);
      onValueChange((prev) => {
        return {
          ...prev,
          startDate: undefined,
          endDate: undefined,
        };
      });
      dispatch(
        clearFilter({
          filterName: filterItemName,
        })
      );
      setPage(0);
    }
  }, [clear]);

  return (
    <>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            className={cn(
              "w-auto max-w-[400px] justify-start text-left font-normal border border-borders-basic-subdued",
              {
                "text-texts-on-basic-white-base font-semibold px-3 h-[34px] rounded-md":
                  isTable,
              }
            )}
          >
            {!isTable && (
              <CalendarIcon className="w-4 h-4 mr-3 text-texts-intense" />
            )}
            {isTable && !startDate && !endDate && (
              <span>{t(`${filterName}`)}</span>
            )}
            {!isTable && mode !== "single" && !startDate && !endDate && (
              <span>{t(`datepicker.chooseDate`)}</span>
            )}
            {mode === "range" && !isTable ? (
              <span>
                {!!startDate
                  ? dayjs(startDate).format("DD. MM. YYYY") + " - "
                  : null}
                {!!endDate ? dayjs(endDate).format("DD. MM. YYYY") : null}
              </span>
            ) : null}
            {mode === "range" && isTable ? (
              <span>
                {!!startDate ? (
                  <span>
                    {t(`${filterName}`)}:{" "}
                    <span className="text-texts-basic-intense">
                      {dayjs(startDate).format("DD. MM. YYYY") + " - "}
                    </span>
                    {!!endDate ? (
                      <span className="text-texts-basic-intense">
                        {dayjs(endDate).format("DD. MM. YYYY")}
                      </span>
                    ) : null}
                  </span>
                ) : null}
              </span>
            ) : null}
            {mode === "single" && granularity === "day" && (
              <span>
                {!!startDate
                  ? dayjs(startDate).format("DD. MM. YYYY")
                  : t(`datepicker.chooseDate`)}
              </span>
            )}
            {mode === "single" && granularity !== "day" && (
              <span>
                {!!startDate
                  ? dayjs(startDate).format("DD. MM. YYYY - HH:mm")
                  : t(`datepicker.chooseDate`)}
              </span>
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent
          align="start"
          className="w-auto p-3 border bg-backgrounds-primary border-borders-basic-subdued"
        >
          <div className="flex flex-col w-auto md:flex-row">
            {mode === "range" && (
              <DateRanges
                t={t}
                setStartDate={setStartDate}
                setEndDate={setEndDate}
              />
            )}
            {mode === "range" ? (
              <>
                <DateTimePicker
                  granularity={granularity}
                  value={startDate}
                  month={startDate}
                  onChange={setStartDate}
                  showOutsideDays={false}
                  weekStartsOn={1}
                  locale={locale}
                  displayFormat={
                    granularity === "day"
                      ? { hour24: "dd. MM. yyyy" }
                      : { hour24: "dd. MM. yyyy - H:mm" }
                  }
                />
                <DateTimePicker
                  disabled={!startDate}
                  granularity={granularity}
                  value={endDate}
                  month={endDate}
                  onChange={setEndDate}
                  showOutsideDays={false}
                  weekStartsOn={1}
                  locale={locale}
                  displayFormat={
                    granularity === "day"
                      ? { hour24: "dd. MM. yyyy" }
                      : { hour24: "dd. MM. yyyy - H:mm" }
                  }
                />
              </>
            ) : (
              <DateTimePicker
                granularity={granularity}
                value={startDate}
                month={startDate}
                onChange={setStartDate}
                showOutsideDays={false}
                weekStartsOn={1}
                displayFormat={
                  granularity === "day"
                    ? { hour24: "dd. MM. yyyy" }
                    : { hour24: "dd. MM. yyyy - H:mm" }
                }
              />
            )}
          </div>
          <div className="flex items-center justify-center p-3">
            <ButtonDefault
              disabled={
                mode === "range"
                  ? !!startDate && !!endDate
                    ? false
                    : true
                  : !!startDate
                  ? false
                  : true
              }
              press={handleValueChange}
              name={t("form.datePickerSave")}
              className="w-[200px] bg-surfaces-basic-intense text-texts-on-basic-intense-base font-semibold self-center"
            />
          </div>
        </PopoverContent>
      </Popover>
    </>
  );
};
