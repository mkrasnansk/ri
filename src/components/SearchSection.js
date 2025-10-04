"use client";
import Image from "next/image";
import { ScrollAnimation } from "./common/ScrollAnimation";
import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const SearchSection = ({ subTitle, title, bgImage, query }) => {
  const [search, setSearch] = useState(query);
  const router = useRouter();
  useEffect(() => {
    ScrollAnimation();
  }, []);

  const createQueryString = useCallback(
    (name, value) => {
      const params = new URLSearchParams(query);
      params.set(name, value);

      return params.toString();
    },
    [query]
  );
  const searchChangeHandler = (event) => {
    setSearch(event.target.value);
  };

  const searchPressHandler = (event) => {
    if (event.key === "Enter" || event.keyCode === 13) {
      router.push("/search" + "?" + createQueryString("q", search));
    }
  };

  return (
    <>
      <section className="">
        <div style={{ position: "relative", width: "100%", height: "200px" }}>
          <Image
            src={bgImage}
            className="mil-bg-img mil-scale"
            data-value-1=".4"
            data-value-2="1.4"
            alt="image"
            fill
            style={{ objectFit: "cover", objectPosition: "top" }}
          />
        </div>

        <div className="mil-overlay" />

        <div className="container">
          <div className="mil-background-grid mil-top-space"></div>
          <div className="mil-banner-content">
            <div className="w-[350px]">
              <div className="mil-sidebar-search-light mil-up mil-mb-30">
                <input
                  type="text"
                  placeholder="Hľadať..."
                  value={query}
                  onChange={searchChangeHandler}
                  onKeyDown={searchPressHandler}
                  id="searchField"
                />
                <button
                  className="flex items-center justify-center p-3"
                  onClick={() => {
                    router.push(
                      "/search" + "?" + createQueryString("q", search)
                    );
                  }}
                >
                  <Image
                    src="/img/icons/13.svg"
                    alt="search"
                    width={24}
                    height={24}
                  />
                </button>
              </div>
            </div>
            <div className="mil-mb-90">
              <span
                className="mil-suptitle mil-upper mil-light mil-up mil-mb-30"
                dangerouslySetInnerHTML={{ __html: subTitle }}
              />

              <h1
                className="mil-light mil-upper mil-up mil-mb-30"
                dangerouslySetInnerHTML={{ __html: title }}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default SearchSection;
