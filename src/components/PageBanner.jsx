"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSearchParams } from "next/navigation";

import { useEffect } from "react";
import { ScrollAnimation } from "./common/ScrollAnimation";
import { ScrollWraper } from "./sections/ScrollWraper";
import { SliderPropsModules } from "./common/SliderPropsModules";
import { Swiper, SwiperSlide } from "swiper/react";
import Image from "next/image";

const PageBanner = ({
  pageTitle,
  breadTitle,
  bgImage,
  images = null,
  position = "left top",
}) => {
  const asPath = usePathname();

  let clearBreadTitle;

  // if (breadTitle != undefined) {
  //   clearBreadTitle = breadTitle;
  // } else {
  //   const regex = /(<([^>]+)>)/gi;
  //   clearBreadTitle = pageTitle.replace(regex, "");
  // }

  if (pageTitle == "Search: %s") {
    const searchParams = useSearchParams();
    const query = searchParams.get("key");

    pageTitle = "Search: " + query;
  }

  useEffect(() => {
    ScrollAnimation();
  }, []);

  return (
    <ScrollWraper>
      {/* banner */}
      <section className="mil-banner mil-banner-sm ">
        {images ? (
          <Swiper
            {...SliderPropsModules.milBannerSlider}
            className="swiper-container mil-banner-slider mil-scale "
            data-value-1=".4"
            data-value-2="1.4"
          >
            {images.map((item, key) => (
              <SwiperSlide
                className="swiper-slide"
                key={`hero-one-slider-item-${key}`}
              >
                <Image
                  src={item.image}
                  className="mil-bg-img "
                  alt={item.alt}
                  style={{ objectPosition: position }}
                  data-swiper-parallax-x="300"
                  data-swiper-parallax-scale="3"
                  fill
                  sizes="100vw"
                  placeholder="blur"
                  blurDataURL={"/1920_1280.png"}
                  priority={key === 0}
                  fetchPriority="high"
                  quality={60}
                  loading={key === 0 ? "eager" : "lazy"}
                />
              </SwiperSlide>
            ))}
          </Swiper>
        ) : (
          <Image
            src={bgImage}
            className="mil-bg-img mil-scale"
            data-value-1=".4"
            data-value-2="1.4"
            alt="image"
            style={{ objectPosition: "top" }}
            fill
            sizes="100vw"
            priority
          />
        )}
        <div className="mil-overlay" />
        <div className="container">
          <div className="mil-background-grid mil-top-space" />

          <div className="mil-banner-content mil-center">
            <div className="mil-mb-90">
              <h1
                className="mil-light mil-upper mil-mb-30"
                dangerouslySetInnerHTML={{ __html: pageTitle }}
              />
              <ul className="mil-breadcrumbs mil-center ">
                <li>
                  <Link href="/">Domov</Link>
                </li>
                {asPath.indexOf("/blog/") != -1 &&
                  asPath.indexOf("/blog/page/") == -1 && (
                    <li>
                      <Link href="/blog">Blog</Link>
                    </li>
                  )}
                {asPath.indexOf("/projects/") != -1 && (
                  <li>
                    <Link href="/projects">Projects</Link>
                  </li>
                )}
                {asPath.indexOf("/catalog/") != -1 &&
                  asPath.indexOf("/accessories") == -1 &&
                  asPath.indexOf("/services") == -1 && (
                    <li>
                      <Link href="/catalog">Katalóg</Link>
                    </li>
                  )}
                {asPath.indexOf("/catalog/") != -1 &&
                  asPath.indexOf("/accessories") != -1 &&
                  breadTitle !== "Rozšírenia výstavby" && (
                    <li>
                      <Link href="/catalog/accessories">
                        Rozšírenia výstavby
                      </Link>
                    </li>
                  )}
                {asPath.indexOf("/catalog/") != -1 &&
                  asPath.indexOf("/services") != -1 &&
                  breadTitle !== "Služby" && (
                    <li>
                      <Link href="/catalog/services">Služby</Link>
                    </li>
                  )}

                <li>
                  <a>{breadTitle}</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      {/* banner end */}
    </ScrollWraper>
  );
};
export default PageBanner;
