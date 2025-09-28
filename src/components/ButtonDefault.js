import React from "react";
import { cn } from "@/libs/utils";

export const ButtonDefault = ({
  press,
  name,
  disabled,
  className,
  type = "button",
  children,
  nameAtr = "",
}) => {
  const handleClick = typeof press === "function" ? press : () => {};

  return (
    <button
      onClick={handleClick}
      type={type}
      name={nameAtr}
      disabled={disabled}
      value="button"
      aria-label="btn"
      className={cn(
        "bg-surfaces-basic-intense relative inline-flex items-center rounded-sm p-2 px-4 font-semibold text-texts-on-basic-intense-base focus:z-10 outline-none text-base disabled:cursor-not-allowed disabled:opacity-50",
        className,
        disabled && "cursor-not-allowed",
        !press && !disabled && "cursor-pointer"
      )}
    >
      {name && <span className="flex justify-center w-full">{name}</span>}
      {children}
    </button>
  );
};
