"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import AppData from "./../../../data";
import Image from "next/image";

const Header = () => {
  const [toggle, setToggle] = useState(false);
  const [activeSubMenu, setActiveSubMenu] = useState(null);
  const asPath = usePathname();

  const isPathActive = (path) => {
    return (asPath.indexOf(path) !== -1 && path !== "/") || asPath === path;
  };

  const handleSubMenuClick = (index, e) => {
    e.preventDefault();
    setActiveSubMenu(activeSubMenu === index ? null : index);
  };

  useEffect(() => {
    // close mobile menu
    setToggle(false);
  }, [asPath]);

  return (
    <div className="mil-top-panel">
      <div className="container-fluid">
        <div className="mil-top-panel-content">
          <Link href="/" className="mil-logo">
            <Image
              src={AppData.header.logo.image}
              alt={AppData.header.logo.alt}
              width={130}
              height={40}
            />
          </Link>

          <div className={`mil-navigation ${toggle ? "mil-active" : ""}`}>
            <nav>
              <ul>
                {AppData.header.menu.map((item, index) => (
                  <li
                    className={`mil-has-children ${
                      isPathActive(item.link) ? "mil-active" : ""
                    }`}
                    key={`header-menu-item-${index}`}
                  >
                    <Link
                      href={item.link}
                      onClick={
                        item.children.length > 0
                          ? (e) => handleSubMenuClick(index, e)
                          : null
                      }
                    >
                      {item.label}
                    </Link>
                    {item.children.length > 0 && (
                      <ul
                        className={activeSubMenu === index ? "mil-active" : ""}
                      >
                        {item.children.map((subitem, subIndex) => (
                          <li
                            key={`header-submenu-item-${subIndex}`}
                            className={
                              isPathActive(subitem.link) ? "mil-active" : ""
                            }
                          >
                            <Link href={subitem.link}>{subitem.label}</Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* right buttons */}
          <div className="mil-top-panel-buttons">
            <Link href="/calculator" className="mil-button mil-sm">
              Začať projekt
            </Link>

            <div
              className={`mil-menu-btn ${toggle ? "mil-active" : ""}`}
              onClick={() => setToggle(!toggle)}
            >
              <span />
            </div>
          </div>
          {/* right buttons end */}
        </div>
      </div>
    </div>
  );
};
export default Header;
