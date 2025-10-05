"use client";

import { useEffect } from "react";
import { ScrollAnimation } from "./common/ScrollAnimation";
import Image from "next/image";

const PageBannerTwo = ({ subTitle, title, bgImage }) => {
  useEffect(() => {
    ScrollAnimation();
  }, []);

  return (
    <>
      {/* banner */}
      <section className="mil-banner mil-banner-sm">
        <Image
          src={bgImage}
          alt="image"
          className="mil-bg-img mil-scale"
          data-value-1=".4"
          data-value-2="1.4"
          style={{ objectPosition: "top" }}
          fill
          sizes="100vw"
          placeholder="blur"
          blurDataURL={"/1920_1280.png"}
          priority
          fetchPriority="high"
          quality={60}
        />

        <div className="mil-overlay" />

        <div className="container">
          <div className="mil-background-grid mil-top-space"></div>
          <div className="mil-banner-content">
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
      {/* banner end */}
    </>
  );
};
export default PageBannerTwo;
