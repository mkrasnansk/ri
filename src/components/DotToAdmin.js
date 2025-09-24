"use client";
import Link from "next/link";
import React from "react";

export const DotToAdmin = ({ cb }) => {
  return (
    <Link href={"/admin"} onClick={() => cb(false)}>
      <div className="h-3 w-3 rounded-full bg-neutral-500"></div>
    </Link>
  );
};
