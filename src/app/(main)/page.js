import HeroOneSlider from "@/components/sliders/HeroOne";
import AboutTwoSection from "./../../components/sections/AboutTwo";
import ProcessSlider from "./../../components/sliders/Process";

export default async function Home() {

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
