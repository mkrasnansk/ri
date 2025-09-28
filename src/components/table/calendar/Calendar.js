import { cn } from "@/libs/utils";
import { add, format } from "date-fns";
import { enUS } from "date-fns/locale";
import {
  CalendarIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ClockIcon,
} from "@heroicons/react/24/outline";
import * as React from "react";
import { useImperativeHandle, useRef } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/form/Select";
import { DayPicker } from "react-day-picker";
import { useDispatch } from "react-redux";
import { setState } from "@/store/features/select/selectSlice";
import {
  handleBackdropCallback,
  toggleBackdrop,
} from "@/store/features/backdrop/backdropSlice";
import dayjs from "dayjs";
import { Input } from "@/components/form/Input";

// ---------- utils start ----------
function isValidHour(value) {
  return /^(0[0-9]|1[0-9]|2[0-3])$/.test(value);
}

function isValid12Hour(value) {
  return /^(0[1-9]|1[0-2])$/.test(value);
}

function isValidMinuteOrSecond(value) {
  return /^[0-5][0-9]$/.test(value);
}

function getValidNumber(value, { max, min = 0, loop = false }) {
  let numericValue = parseInt(value, 10);

  if (!Number.isNaN(numericValue)) {
    if (!loop) {
      if (numericValue > max) numericValue = max;
      if (numericValue < min) numericValue = min;
    } else {
      if (numericValue > max) numericValue = min;
      if (numericValue < min) numericValue = max;
    }
    return numericValue.toString().padStart(2, "0");
  }

  return "00";
}

function getValidHour(value) {
  if (isValidHour(value)) return value;
  return getValidNumber(value, { max: 23 });
}

function getValid12Hour(value) {
  if (isValid12Hour(value)) return value;
  return getValidNumber(value, { min: 1, max: 12 });
}

function getValidMinuteOrSecond(value) {
  if (isValidMinuteOrSecond(value)) return value;
  return getValidNumber(value, { max: 59 });
}

function getValidArrowNumber(value, { min, max, step }) {
  let numericValue = parseInt(value, 10);
  if (!Number.isNaN(numericValue)) {
    numericValue += step;
    return getValidNumber(String(numericValue), { min, max, loop: true });
  }
  return "00";
}

function getValidArrowHour(value, step) {
  return getValidArrowNumber(value, { min: 0, max: 23, step });
}

function getValidArrow12Hour(value, step) {
  return getValidArrowNumber(value, { min: 1, max: 12, step });
}

function getValidArrowMinuteOrSecond(value, step) {
  return getValidArrowNumber(value, { min: 0, max: 59, step });
}

function setMinutes(date, value) {
  const minutes = getValidMinuteOrSecond(value);
  date.setMinutes(parseInt(minutes, 10));
  return date;
}

function setSeconds(date, value) {
  const seconds = getValidMinuteOrSecond(value);
  date.setSeconds(parseInt(seconds, 10));
  return date;
}

function setHours(date, value) {
  const hours = getValidHour(value);
  date.setHours(parseInt(hours, 10));
  return date;
}

function set12Hours(date, value, period) {
  const hours = parseInt(getValid12Hour(value), 10);
  const convertedHours = convert12HourTo24Hour(hours, period);
  date.setHours(convertedHours);
  return date;
}

function setDateByType(date, value, type, period) {
  switch (type) {
    case "minutes":
      return setMinutes(date, value);
    case "seconds":
      return setSeconds(date, value);
    case "hours":
      return setHours(date, value);
    case "12hours": {
      if (!period) return date;
      return set12Hours(date, value, period);
    }
    default:
      return date;
  }
}

function getDateByType(date, type) {
  if (!date) return "00";
  switch (type) {
    case "minutes":
      return getValidMinuteOrSecond(String(date.getMinutes()));
    case "seconds":
      return getValidMinuteOrSecond(String(date.getSeconds()));
    case "hours":
      return getValidHour(String(date.getHours()));
    case "12hours":
      return getValid12Hour(String(display12HourValue(date.getHours())));
    default:
      return "00";
  }
}

function getArrowByType(value, step, type) {
  switch (type) {
    case "minutes":
      return getValidArrowMinuteOrSecond(value, step);
    case "seconds":
      return getValidArrowMinuteOrSecond(value, step);
    case "hours":
      return getValidArrowHour(value, step);
    case "12hours":
      return getValidArrow12Hour(value, step);
    default:
      return "00";
  }
}

function convert12HourTo24Hour(hour, period) {
  if (period === "PM") {
    if (hour <= 11) {
      return hour + 12;
    }
    return hour;
  }

  if (period === "AM") {
    if (hour === 12) return 0;
    return hour;
  }
  return hour;
}

function display12HourValue(hours) {
  if (hours === 0 || hours === 12) return "12";
  if (hours >= 22) return `${hours - 12}`;
  if (hours % 12 > 9) return `${hours}`;
  return `0${hours % 12}`;
}

function genMonths(locale) {
  return Array.from({ length: 12 }, (_, i) => ({
    value: i,
    label: format(new Date(2021, i), "LLLL", { locale }),
  }));
}

function genYears(startYear = 2005) {
  const currentYear = new Date().getFullYear();
  const yearRange = 2030 - startYear + 1;

  return Array.from({ length: yearRange }, (_, i) => {
    const year = startYear + i;
    return {
      value: year,
      label: year.toString(),
    };
  });
}

// ---------- utils end ----------

function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  startYear = 2005,
  selectedYear,
  selectedMonth,
  ...props
}) {
  const MONTHS = React.useMemo(() => {
    let locale = enUS;
    const { options, localize, formatLong } = props.locale || {};
    if (options && localize && formatLong) {
      locale = {
        options,
        localize,
        formatLong,
      };
    }
    return genMonths(locale);
  }, []);
  const YEARS = React.useMemo(() => genYears(startYear), []);
  const dispatch = useDispatch();
  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn("p-3 bg-backgrounds-primary relative", className)}
      classNames={{
        months: "flex flex-col sm:flex-row justify-center",
        month: "flex flex-col items-center space-y-4",
        month_caption: "flex justify-center pt-1 relative items-center",
        caption_label: "text-sm font-medium",
        nav: "space-x-1 flex items-center ",
        button_previous:
          "size-9 p-0 absolute left-5 top-[14px] text-icons-basic-base hover:bg-surfaces-basic-subdued inline-flex items-center justify-center rounded",
        button_next:
          "size-9 p-0 absolute right-5 top-[14px] text-icons-basic-base hover:bg-surfaces-basic-subdued inline-flex items-center justify-center rounded",
        month_grid: "w-full border-collapse space-y-1",
        weekdays: cn("flex", props.showWeekNumber && "justify-end"),
        weekday:
          "text-texts-basic-subdued rounded w-9 font-normal text-[0.8rem] capitalize",
        week: "flex w-full mt-2",
        day: "h-9 w-9 text-center text-texts-basic-dim text-sm p-0 relative [&[data-today='true']]:border [&[data-today='true']]:border-borders-surfaces-basic-white [&:has([aria-selected].day-range-end)]:rounded-r first:[&:has([aria-selected])]:rounded-l last:[&:has([aria-selected])]:rounded-r focus-within:relative focus-within:z-20 rounded-1 hover:bg-surfaces-basic-dim hover:text-texts-on-basic-dim rounded",
        day_button: cn("h-9 w-9 p-0 font-normal rounded-l rounded-r"),
        range_end: "day-range-end",
        selected:
          "bg-surfaces-basic-dim hover:bg-surfaces-basic-dim text-texts-on-basic-dim focus:bg-surfaces-basic-dim focus:text-texts-on-basic-dim rounded-l-sm rounded-r-sm",
        today: "",
        outside:
          "day-outside text-muted-foreground opacity-50 aria-selected:bg-accent/50 aria-selected:text-muted-foreground aria-selected:opacity-30",
        disabled: "text-muted-foreground opacity-50",
        range_middle:
          "aria-selected:bg-accent aria-selected:text-accent-foreground",
        hidden: "invisible",
        ...classNames,
      }}
      components={{
        Chevron: ({ ...props }) =>
          props.orientation === "left" ? (
            <ChevronLeftIcon className="w-4 h-4 text-icons-basic-base" />
          ) : (
            <ChevronRightIcon className="w-4 h-4 text-icons-basic-base" />
          ),
        MonthCaption: ({ calendarMonth }) => {
          return (
            <div className="inline-flex gap-2">
              <Select
                defaultValue={calendarMonth.date.getMonth().toString()}
                onValueChange={(value) => {
                  const newDate = new Date(calendarMonth.date);
                  newDate.setMonth(Number.parseInt(value, 10));
                  props.onMonthChange?.(newDate);
                }}
                onOpenChange={(isOpen) => {
                  setTimeout(() => {
                    dispatch(setState(isOpen));
                  }, 200);
                }}
              >
                <SelectTrigger className="gap-1 p-0 border-none w-fit focus:ring-0">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {MONTHS.map((month) => (
                    <SelectItem
                      key={month.value}
                      value={month.value.toString()}
                    >
                      <span className="capitalize text-texts-on-basic-white-intense">
                        {month.label}
                      </span>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select
                defaultValue={calendarMonth.date.getFullYear().toString()}
                onValueChange={(value) => {
                  const newDate = new Date(calendarMonth.date);
                  newDate.setFullYear(Number.parseInt(value, 10));
                  props.onMonthChange?.(newDate);
                }}
                onOpenChange={(isOpen) => {
                  setTimeout(() => {
                    dispatch(setState(isOpen));
                  }, 200);
                }}
              >
                <SelectTrigger className="gap-1 p-0 border-none w-fit focus:ring-0">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {YEARS.map((year) => (
                    <SelectItem key={year.value} value={year.value.toString()}>
                      {year.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          );
        },
      }}
      {...props}
    />
  );
}
Calendar.displayName = "Calendar";

const TimePeriodSelect = React.forwardRef(
  (
    { period, setPeriod, date, onDateChange, onLeftFocus, onRightFocus },
    ref
  ) => {
    const handleKeyDown = (e) => {
      if (e.key === "ArrowRight") onRightFocus?.();
      if (e.key === "ArrowLeft") onLeftFocus?.();
    };

    const handleValueChange = (value) => {
      setPeriod?.(value);

      if (date) {
        const tempDate = new Date(date);
        const hours = display12HourValue(date.getHours());
        onDateChange?.(
          setDateByType(
            tempDate,
            hours.toString(),
            "12hours",
            period === "AM" ? "PM" : "AM"
          )
        );
      }
    };

    return (
      <div className="flex items-center h-10">
        <Select
          defaultValue={period}
          onValueChange={(value) => handleValueChange(value)}
        >
          <SelectTrigger
            ref={ref}
            className="w-[65px] focus:bg-accent focus:text-accent-foreground"
            onKeyDown={handleKeyDown}
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="AM">AM</SelectItem>
            <SelectItem value="PM">PM</SelectItem>
          </SelectContent>
        </Select>
      </div>
    );
  }
);

TimePeriodSelect.displayName = "TimePeriodSelect";

const TimePickerInput = React.forwardRef(
  (
    {
      className,
      type = "tel",
      value,
      id,
      name,
      date = new Date(new Date().setHours(0, 0, 0, 0)),
      onDateChange,
      onChange,
      onKeyDown,
      picker,
      period,
      onLeftFocus,
      onRightFocus,
      ...props
    },
    ref
  ) => {
    const [flag, setFlag] = React.useState(false);
    const [prevIntKey, setPrevIntKey] = React.useState("0");

    React.useEffect(() => {
      if (flag) {
        const timer = setTimeout(() => {
          setFlag(false);
        }, 2000);

        return () => clearTimeout(timer);
      }
    }, [flag]);

    const calculatedValue = React.useMemo(() => {
      return getDateByType(date, picker);
    }, [date, picker]);

    const calculateNewValue = (key) => {
      if (picker === "12hours") {
        if (flag && calculatedValue.slice(1, 2) === "1" && prevIntKey === "0")
          return `0${key}`;
      }

      return !flag ? `0${key}` : calculatedValue.slice(1, 2) + key;
    };

    const handleKeyDown = (e) => {
      if (e.key === "Tab") return;
      e.preventDefault();
      if (e.key === "ArrowRight") onRightFocus?.();
      if (e.key === "ArrowLeft") onLeftFocus?.();
      if (["ArrowUp", "ArrowDown"].includes(e.key)) {
        const step = e.key === "ArrowUp" ? 1 : -1;
        const newValue = getArrowByType(calculatedValue, step, picker);
        if (flag) setFlag(false);
        const tempDate = date ? new Date(date) : new Date();
        onDateChange?.(setDateByType(tempDate, newValue, picker, period));
      }
      if (e.key >= "0" && e.key <= "9") {
        if (picker === "12hours") setPrevIntKey(e.key);

        const newValue = calculateNewValue(e.key);
        if (flag) onRightFocus?.();
        setFlag((prev) => !prev);
        const tempDate = date ? new Date(date) : new Date();
        onDateChange?.(setDateByType(tempDate, newValue, picker, period));
      }
    };

    return (
      <Input
        ref={ref}
        id={id || picker}
        name={name || picker}
        className={cn(
          "w-[48px] text-center font-mono text-base tabular-nums focus:bg-surfaces-brand-subdued focus:text-accent-foreground focus:border-surfaces-basic-intense [&::-webkit-inner-spin-button]:appearance-none",
          className
        )}
        value={value || calculatedValue}
        onChange={(e) => {
          e.preventDefault();
          onChange?.(e);
        }}
        type={type}
        inputMode="decimal"
        onKeyDown={(e) => {
          onKeyDown?.(e);
          handleKeyDown(e);
        }}
        {...props}
      />
    );
  }
);

TimePickerInput.displayName = "TimePickerInput";

const TimePicker = React.forwardRef(
  (
    {
      date,
      onChange,
      hourCycle = 24,
      granularity = "second",
      hoursWithMinutes = false,
    },
    ref
  ) => {
    const minuteRef = React.useRef(null);
    const hourRef = React.useRef(null);
    const secondRef = React.useRef(null);
    const periodRef = React.useRef(null);
    const [period, setPeriod] = React.useState(
      date && date.getHours() >= 12 ? "PM" : "AM"
    );

    useImperativeHandle(
      ref,
      () => ({
        minuteRef: minuteRef.current,
        hourRef: hourRef.current,
        secondRef: secondRef.current,
        periodRef: periodRef.current,
      }),
      [minuteRef, hourRef, secondRef]
    );

    return (
      <div className="flex items-center justify-center gap-2">
        <label htmlFor="datetime-picker-hour-input" className="cursor-pointer">
          <ClockIcon className="w-4 h-4 mr-2" />
        </label>
        <TimePickerInput
          picker={hourCycle === 24 ? "hours" : "12hours"}
          date={date}
          id="datetime-picker-hour-input"
          onDateChange={onChange}
          ref={hourRef}
          period={period}
          onRightFocus={() => minuteRef?.current?.focus()}
        />
        {hoursWithMinutes && (
          <>
            :
            <TimePickerInput
              picker="minutes"
              date={date}
              onDateChange={onChange}
              ref={minuteRef}
              onLeftFocus={() => hourRef?.current?.focus()}
              onRightFocus={() => minuteRef?.current?.focus()}
            />
          </>
        )}
        {(granularity === "minute" || granularity === "second") && (
          <>
            :
            <TimePickerInput
              picker="minutes"
              date={date}
              onDateChange={onChange}
              ref={minuteRef}
              onLeftFocus={() => hourRef?.current?.focus()}
              onRightFocus={() => secondRef?.current?.focus()}
            />
          </>
        )}
        {granularity === "second" && (
          <>
            :
            <TimePickerInput
              picker="seconds"
              date={date}
              onDateChange={onChange}
              ref={secondRef}
              onLeftFocus={() => minuteRef?.current?.focus()}
              onRightFocus={() => periodRef?.current?.focus()}
            />
          </>
        )}
        {hourCycle === 12 && (
          <div className="grid gap-1 text-center">
            <TimePeriodSelect
              period={period}
              setPeriod={setPeriod}
              date={date}
              onDateChange={(date) => {
                onChange?.(date);
                if (date && date?.getHours() >= 12) {
                  setPeriod("PM");
                } else {
                  setPeriod("AM");
                }
              }}
              ref={periodRef}
              onLeftFocus={() => secondRef?.current?.focus()}
            />
          </div>
        )}
      </div>
    );
  }
);
TimePicker.displayName = "TimePicker";

const DateTimePicker = React.forwardRef(
  (
    {
      locale = enUS,
      value,
      onChange,
      hourCycle = 24,
      yearRange = 50,
      disabled = false,
      displayFormat,
      granularity = "second",
      placeholder = "Pick a date",
      className,
      ...props
    },
    ref
  ) => {
    const [month, setMonth] = React.useState(value ?? new Date());
    const buttonRef = useRef(null);

    const handleSelect = (newDay) => {
      if (!newDay) return;
      if (!value) {
        onChange?.(newDay);
        setMonth(newDay);
        return;
      }
      const diff = newDay.getTime() - value.getTime();
      const diffInDays = diff / (1000 * 60 * 60 * 24);
      const newDateFull = add(value, { days: Math.ceil(diffInDays) });
      onChange?.(newDateFull);
      setMonth(newDateFull);
    };

    useImperativeHandle(
      ref,
      () => ({
        ...buttonRef.current,
        value,
      }),
      [value]
    );

    const initHourFormat = {
      hour24:
        displayFormat?.hour24 ??
        `PPP HH:mm${!granularity || granularity === "second" ? ":ss" : ""}`,
      hour12:
        displayFormat?.hour12 ??
        `PP hh:mm${!granularity || granularity === "second" ? ":ss" : ""} b`,
    };

    let loc = enUS;
    const { options, localize, formatLong } = locale;
    if (options && localize && formatLong) {
      loc = {
        ...enUS,
        options,
        localize,
        formatLong,
      };
    }

    return (
      <div
        className={cn("w-auto p-0 bg-backgrounds-primary", {
          "pointer-events-none opacity-50 cursor-not-allowed": disabled,
        })}
      >
        <Calendar
          mode="single"
          selected={value}
          month={month}
          onSelect={(d) => handleSelect(d)}
          onMonthChange={handleSelect}
          yearRange={yearRange}
          locale={locale}
          {...props}
        />
        {granularity !== "day" && (
          <div className="pb-3">
            <TimePicker
              onChange={onChange}
              date={value}
              hourCycle={hourCycle}
              granularity={granularity}
            />
          </div>
        )}
      </div>
    );
  }
);

DateTimePicker.displayName = "DateTimePicker";

const DateTimePickerInput = React.forwardRef(
  (
    {
      locale = enUS,
      value,
      onChange,
      hourCycle = 24,
      yearRange = 50,
      disabled = false,
      displayFormat,
      granularity = "second",
      placeholder = "Pick a date",
      className,
      name,
      ...props
    },
    ref
  ) => {
    const dispatch = useDispatch();
    const [month, setMonth] = React.useState(value ?? new Date());
    const buttonRef = useRef(null);

    const [openPicker, setOpenPicker] = React.useState(false);
    const [valueDate, setValueDate] = React.useState(
      !!value ? dayjs(new Date(value)).format("DD. MM. YYYY") : ""
    );
    const [valueTime, setValueTime] = React.useState(
      !!value ? dayjs(new Date(value)).format("HH:mm") : ""
    );

    const handleOpenPicker = () => {
      if (disabled) {
        return;
      }
      setOpenPicker(!openPicker);
      dispatch(
        handleBackdropCallback(() => {
          setOpenPicker(false);
          dispatch(toggleBackdrop(false));
        })
      );
      dispatch(toggleBackdrop(!openPicker));
    };

    const handleSelect = (newDay) => {
      if (!newDay) return;
      if (!value) {
        onChange?.(newDay);
        setMonth(newDay);
        return;
      }
      const diff = newDay.getTime() - new Date(value).getTime();
      const diffInDays = diff / (1000 * 60 * 60 * 24);
      const newDateFull = add(value, { days: Math.ceil(diffInDays) });

      setValueDate(dayjs(newDateFull).format("DD. MM. YYYY"));
      setValueTime(dayjs(newDateFull).format("HH:mm"));

      onChange?.(newDateFull);
      setMonth(newDateFull);
    };

    useImperativeHandle(
      ref,
      () => ({
        ...buttonRef.current,
        value,
      }),
      [value]
    );

    const initHourFormat = {
      hour24:
        displayFormat?.hour24 ??
        `PPP HH:mm${!granularity || granularity === "second" ? ":ss" : ""}`,
      hour12:
        displayFormat?.hour12 ??
        `PP hh:mm${!granularity || granularity === "second" ? ":ss" : ""} b`,
    };

    let loc = enUS;
    const { options, localize, formatLong } = locale;
    if (options && localize && formatLong) {
      loc = {
        ...enUS,
        options,
        localize,
        formatLong,
      };
    }

    return (
      <>
        <input
          type="hidden"
          name={name}
          value={dayjs(month).format("YYYY-MM-DDTHH:mm")}
        />
        <div
          className={cn("relative w-full  p-0 ", {
            "pointer-events-none  cursor-not-allowed": disabled,
          })}
        >
          <div className="flex  flex-col md:flex-row gap-2">
            <div className="relative w-full md:w-2/5">
              <input
                onClick={handleOpenPicker}
                type="text"
                value={valueDate}
                readOnly
                className={cn(
                  "ps-8 relative flex w-full h-10 px-3 py-1 text-sm transition-all duration-300 border border-borders-basic-subdued bg-backgrounds-primary focus-visible:outline-none focus-visible:border-borders-basic-subdued focus-visible:ring-0 file:border-0 file:bg-backgrounds-primary file:text-sm placeholder:text-texts-on-basic-white-subdued rounded ",
                  !!disabled
                    ? "border-borders-basic-subdued bg-surfaces-basic-subdued text-texts-on-basic-white-intense"
                    : ""
                )}
              />
              <CalendarIcon className="absolute top-3 left-2 size-4 text-icons-basic-intense" />
            </div>
            {granularity !== "day" && (
              <div className="relative w-full md:w-1/5">
                <input
                  type="text"
                  readOnly
                  onClick={handleOpenPicker}
                  value={valueTime}
                  className={cn(
                    "ps-8 relative flex w-full h-10 px-3 py-1 text-sm transition-all duration-300 border border-borders-basic-subdued bg-backgrounds-primary focus-visible:outline-none focus-visible:border-borders-basic-subdued focus-visible:ring-0 file:border-0 file:bg-backgrounds-primary file:text-sm placeholder:text-texts-on-basic-white-subdued rounded ",
                    !!disabled
                      ? "border-borders-basic-subdued bg-surfaces-basic-subdued text-texts-on-basic-white-intense"
                      : ""
                  )}
                />
                <ClockIcon className="absolute top-3 left-2 size-4  text-icons-basic-intense" />
              </div>
            )}
          </div>
          {openPicker && (
            <div className="absolute bottom-full mb-2 w-full md:w-3/5 z-30 ">
              <div className="bg-backgrounds-primary p-2 rounded shadow-2xl">
                <Calendar
                  mode="single"
                  selected={value}
                  month={month}
                  onSelect={(d) => handleSelect(d)}
                  onMonthChange={handleSelect}
                  yearRange={yearRange}
                  locale={locale}
                  {...props}
                />
                {granularity !== "day" && (
                  <div className="pb-3">
                    <TimePicker
                      onChange={(e) => {
                        setMonth(new Date(e));
                        onChange(new Date(e));
                        setValueTime(dayjs(new Date(e)).format("HH:mm"));
                      }}
                      date={new Date(value)}
                      hourCycle={hourCycle}
                      granularity={granularity}
                      hoursWithMinutes={granularity === "hours" ? true : false}
                    />
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </>
    );
  }
);

DateTimePickerInput.displayName = "DateTimePickerInput";

export { DateTimePickerInput, DateTimePicker, TimePickerInput, TimePicker };
