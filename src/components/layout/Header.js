"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import AppData from "./../../../data";

const Header = () => {
  const [toggle, setToggle] = useState(false);
  const [activeSubMenu, setActiveSubMenu] = useState(null);
  const asPath = usePathname();

  const isPathActive = path => {
    return (asPath.indexOf(path) !== -1 && path !== "/") || asPath === path;
  };

  const handleSubMenuClick = (index, e) => {
    e.preventDefault();
    setActiveSubMenu(activeSubMenu === index ? null : index);
  };

  useEffect(
    () => {
      // close mobile menu
      setToggle(false);
    },
    [asPath]
  );

  return (
    <div
      className={`
        fixed z-[999] top-0 left-0 right-0 w-full border-b border-lt-10 transition duration-300
        ${toggle ? "bg-dt-90 backdrop-blur-[8px]" : ""}
      `}
    >
      <div className="container mx-auto px-4">
        <div className="h-[100px] flex justify-between items-center transition duration-300">
          {/* Logo */}
          <Link href="/" className="flex justify-between items-center">
            <img
              src={AppData.header.logo.image}
              alt={AppData.header.logo.alt}
              style={{ width: "130px" }}
            />
          </Link>

          {/* Navigation */}
          <div
            className={`flex justify-center text-center ${toggle
              ? "mil-active"
              : ""}`}
          >
            <nav className="w-full flex">
              <ul className="flex p-0 m-0 list-none">
                {AppData.header.menu.map((item, index) =>
                  <li
                    key={`header-menu-item-${index}`}
                    className={`
                      flex items-center mr-[30px] list-none
                      ${isPathActive(item.link) ? "bg-accent text-dark" : ""}
                      ${item.children.length > 0 ? "relative pr-[10px]" : ""}
                    `}
                  >
                    <Link
                      href={item.link}
                      onClick={
                        item.children.length > 0
                          ? e => handleSubMenuClick(index, e)
                          : undefined
                      }
                    >
                      <span className="font-semibold uppercase text-[12px] whitespace-nowrap px-[10px] transition duration-150 hover:text-accent">
                        {item.label}
                      </span>
                    </Link>
                    {item.children.length > 0 &&
                      <ul
                        className={`
                          absolute left-[-30px] top-[63px] min-w-[200px] p-8 bg-accent transition duration-300
                          ${activeSubMenu === index
                            ? "opacity-100 pointer-events-auto transform translate-y-0 scale-100"
                            : "opacity-0 pointer-events-none transform translate-y-2 scale-95"}
                        `}
                      >
                        {item.children.map((subitem, subIndex) =>
                          <li
                            key={`header-submenu-item-${subIndex}`}
                            className={`
                              mb-4 last:mb-0 relative
                              ${isPathActive(subitem.link)
                                ? "bg-accent text-dark"
                                : ""}
                            `}
                          >
                            <Link href={subitem.link}>
                              <span className="transition duration-150 hover:translate-x-1">
                                {subitem.label}
                              </span>
                            </Link>
                          </li>
                        )}
                      </ul>}
                  </li>
                )}
              </ul>
            </nav>
          </div>

          {/* Right Buttons */}
          <div className="flex items-center">
            <Link
              href="/contact"
              className="px-4 py-2 bg-blue-500 text-white rounded hidden xl:inline-block"
            >
              Start A Project
            </Link>

            <div
              className={`
                h-[24px] cursor-pointer flex justify-center items-center transition duration-300 ml-4 xl:hidden
                ${toggle ? "transform rotate-45" : ""}
              `}
              onClick={() => setToggle(!toggle)}
            >
              <span className="block relative w-[24px] h-[2px] bg-light before:content-[''] before:absolute before:w-[24px] before:h-[2px] before:bg-light before:-top-2 after:content-[''] after:absolute after:w-[24px] after:h-[2px] after:bg-light after:top-2" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Header;
