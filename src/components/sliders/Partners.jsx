"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { SliderProps } from './../common/SliderProps';

const Data = {
    "items": [
        {
            "image": "/img/partners/1.png",
            "alt": "logo"
        },
        {
            "image": "/img/partners/2.png",
            "alt": "logo"
        },
        {
            "image": "/img/partners/3.png",
            "alt": "logo"
        },
        {
            "image": "/img/partners/4.png",
            "alt": "logo"
        },
        {
            "image": "/img/partners/5.png",
            "alt": "logo"
        },
        {
            "image": "/img/partners/6.png",
            "alt": "logo"
        }
    ]
}
const PartnersSlider = ( { bgStyle } ) => {
  return (
    <>
    {/* partners */}
    <div className={`mil-${bgStyle}-bg mil-partners mil-relative`}>
        {bgStyle == "soft" &&
        <img src="/img/other/bg.svg" className="mil-bg-img" alt="image" />
        }
        
        <div className="container mil-p-120-120">
            <div className="mil-background-grid mil-softened" />
            
            <Swiper
                {...SliderProps.milInfiniteSlider}
                className="swiper-container mil-infinite-show mil-up"
            >
                {Data.items.map((item, key) => (
                <SwiperSlide className="swiper-slide" key={`partners-slider-item-${key}`}>
                    <a href={item.link} target="_blank" className="mil-partner-frame" style={{"width": "60px"}}><img src={item.image} alt={item.alt} /></a>
                </SwiperSlide>
                ))}
            </Swiper>
        </div>
    </div>
    {/* partners end */}
    </>
  );
};
export default PartnersSlider;