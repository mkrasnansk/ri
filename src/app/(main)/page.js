import HeroOneSlider from "@/components/sliders/HeroOne";
import { getSession } from "../api/auth/auth";
import AboutTwoSection from "./../../components/sections/AboutTwo";
import ProcessSlider from "./../../components/sliders/Process";

export default async function Home() {
  const session = await getSession();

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
