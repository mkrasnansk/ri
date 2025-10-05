"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { SliderPropsModules } from "../common/SliderPropsModules";
import { ScrollAnimation } from "../common/ScrollAnimation";
import { useEffect } from "react";
import Image from "next/image";

const FullImageSlider = ({ items }) => {
  useEffect(() => {
    ScrollAnimation();
  }, []);
  return (
    <>
      {/* full image slider */}
      <div className="mil-illustration-slider-frame mil-up">
        <Swiper
          {...SliderPropsModules.milIllustrationSlider}
          className="swiper-container mil-illustration-slider"
        >
          {items.map((item, key) => (
            <SwiperSlide
              className="swiper-slide"
              key={`full-image-slider-item-${key}`}
            >
              <div
                className="mil-illustration mil-fw-item "
                data-swiper-parallax-x="50"
                data-swiper-parallax-scale="1.3"
              >
                <div className="mil-image-frame bg-amber-50">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    style={{ objectFit: "contain" }}
                  />
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
        <div className="container">
          <div className="mil-illustration-slider-nav mil-up">
            <div className="mil-nav-buttons">
              <div className="mil-slider-button mil-illustration-prev">
                Prev
              </div>
              <div className="mil-slider-button mil-illustration-next">
                Next
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* full image slider end */}
    </>
  );
};
export default FullImageSlider;
