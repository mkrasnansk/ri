"use client";
import * as HeroIcons from "@heroicons/react/24/outline";
import * as HeroIconsSolid from "@heroicons/react/24/solid";

export const HIcon = ({ icon, classNames, iconType = "outline" }) => {
  const { ...icons } = iconType === "outline" ? HeroIcons : HeroIconsSolid;
  const TheIcon = icons[icon];
  return (
    <div>
      <TheIcon aria-hidden="true" className={classNames} />
    </div>
  );
};
