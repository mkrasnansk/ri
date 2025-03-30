import Image from "next/image";
import PartnersSlider from "./../../components/sliders/Partners";
import AboutTwoSection from "./../../components/sections/AboutTwo";
import ProcessSlider from './../../components/sliders/Process';
import HeroOneSlider from "@/components/sliders/HeroOne";


export default function Home() {
  return (
    <div className="w-full ">
      <HeroOneSlider />
      {/* <PartnersSlider bgStyle={"accent"} /> */}
      <AboutTwoSection />
      <ProcessSlider bgStyle={"soft"} />
      {/*<CountersSection />
      <ContactSection />
      <AwardsSection /> */}
    </div>
  );
}
