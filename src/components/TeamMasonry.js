"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

const TeamMasonry = ({ team, categories }) => {
  const isotope = useRef(null);
  const [filterKey, setFilterKey] = useState("*");

  useEffect(() => {
    // Dynamicky importujeme Isotope až na klientovi
    import("isotope-layout").then(({ default: Isotope }) => {
      isotope.current = new Isotope(".mil-team-grid", {
        itemSelector: ".mil-grid-item",
        percentPosition: true,
        masonry: {
          columnWidth: ".mil-grid-item",
        },
        transitionDuration: "0.5s",
      });
    });
  }, []);

  useEffect(() => {
    if (isotope.current) {
      if (filterKey === "*") {
        isotope.current.arrange({ filter: "*" });
      } else {
        isotope.current.arrange({ filter: `.${filterKey}` });
      }
    }
  }, [filterKey]);

  const handleFilterKeyChange = (key, e) => {
    e.preventDefault();
    setFilterKey(key);

    const filterLinks = document.querySelectorAll(".mil-filter a");
    filterLinks.forEach((filter) => {
      const filterValue = filter.getAttribute("data-filter");
      if (filterValue === key) {
        filter.classList.add("mil-current");
      } else {
        filter.classList.remove("mil-current");
      }
    });
  };

  return (
    <>
      {/* Filter */}
      <div className="mil-filter mil-up mil-mb-90">
        <div className="mil-filter-links">
          <a
            href="#"
            data-filter="*"
            className="mil-current"
            onClick={(e) => handleFilterKeyChange("*", e)}
          >
            All
          </a>
          {categories.map((item, i) => (
            <a
              href="#"
              data-filter={item.slug}
              key={`team-filter-item-${i}`}
              onClick={(e) => handleFilterKeyChange(item.slug, e)}
            >
              {item.name}
            </a>
          ))}
        </div>
      </div>
      <div className="row mil-team-grid">
        {team.map((item, i) => (
          <div
            className={`col-sm-6 col-lg-3 mil-grid-item mil-up ${[
              ...new Set(item.categories),
            ].join(" ")}`}
            key={`team-item-${i}`}
          >
            <Link href={`/team/${item.id}`} className="mil-team-member">
              <div className="mil-avatar mil-mb-30">
                <img src={"/img/icons/8.svg"} alt={item.fullname} />
              </div>
              <h6 className="mil-upper mil-mb-10">{item.fullname}</h6>
              <p className="mil-dark-soft">{item.position}</p>
            </Link>
          </div>
        ))}
      </div>
    </>
  );
};

export default TeamMasonry;
