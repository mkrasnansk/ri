import Image from "next/image";
import HeroOneSlider from "./../../components/sliders/HeroOne";
import PartnersSlider from "./../../components/sliders/Partners";
import AboutTwoSection from "./../../components/sections/AboutTwo";
import ProcessSlider from "./../../components/sliders/Process";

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
