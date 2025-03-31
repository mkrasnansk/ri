// import SwiperCore, {
// } from "swiper";

import { Parallax, Navigation, Autoplay } from "swiper/modules";

// SwiperCore.use([
//   Navigation,
//   Autoplay,
//   Parallax,
// ]);

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export const SliderProps = {
  milInfiniteSlider: {
    modules: [Navigation, Autoplay, Parallax],
    slidesPerView: 1,
    spaceBetween: 0,
    speed: 4000,
    autoplay: true,
    autoplay: {
      delay: 0,
    },
    loop: true,
    freeMode: true,
    breakpoints: {
      768: {
        slidesPerView: 2,
      },
      992: {
        slidesPerView: 4,
      },
    },
  },
  milBannerSlider: {
    modules: [Navigation, Autoplay, Parallax],
    slidesPerView: 1,
    spaceBetween: 30,
    speed: 800,
    autoplay: {
      delay: 5000,
    },
    effect: "fade",
    parallax: true,
    loop: true,
    navigation: {
      prevEl: ".mil-banner-prev",
      nextEl: ".mil-banner-next",
    },
    pagination: {
      el: ".mil-banner-pagination",
      type: "bullets",
      clickable: true,
    },
  },
  milBannerSlider2: {
    modules: [Navigation, Autoplay, Parallax],
    slidesPerView: 1,
    spaceBetween: 30,
    speed: 800,
    autoplay: {
      delay: 5000,
    },
    effect: "fade",
    parallax: true,
    loop: true,
    navigation: {
      prevEl: ".mil-banner-prev",
      nextEl: ".mil-banner-next",
    },
    pagination: {
      el: ".mil-banner-pagination",
      type: "bullets",
      clickable: true,
    },
  },
  milProcessSlider: {
    modules: [Navigation, Autoplay, Parallax],
    slidesPerView: 1,
    spaceBetween: 30,
    speed: 800,
    parallax: true,
    navigation: {
      prevEl: ".mil-process-prev",
      nextEl: ".mil-process-next",
    },
    pagination: {
      el: ".mil-banner-pagination",
      type: "bullets",
      clickable: true,
    },
  },
  milReviewsSlider: {
    modules: [Navigation, Autoplay, Parallax],
    slidesPerView: 1,
    spaceBetween: 30,
    speed: 800,
    effect: "fade",
    parallax: true,
    navigation: {
      prevEl: ".mil-process-prev",
      nextEl: ".mil-process-next",
    },
    pagination: {
      el: ".mil-banner-pagination",
      type: "bullets",
      clickable: true,
    },
  },
  milIllustrationSlider: {
    modules: [Navigation, Autoplay, Parallax],
    slidesPerView: 1,
    spaceBetween: 30,
    speed: 800,
    effect: "fade",
    parallax: true,
    navigation: {
      prevEl: ".mil-illustration-prev",
      nextEl: ".mil-illustration-next",
    },
  },
};
