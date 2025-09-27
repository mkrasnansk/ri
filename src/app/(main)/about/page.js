import PageBanner from "@/components/PageBanner";
import ContactInfoSection from "@/components/sections/ContactInfo";
import ServicesTwoSection from "@/components/sections/ServicesTwo";
import CompanySlider from "@/components/sliders/Company";
import PartnersSlider from "@/components/sliders/Partners";

export const metadata = {
  title: "O nás – MODERNYDOM.COM",
  description:
    "Pomáhame mladým rodinám získať ich vysnívané bývanie v moderných a zdravých drevodomoch, pričom zabezpečíme celý proces bez zbytočného stresu.",
  openGraph: {
    title: "O nás – MODERNYDOM.COM",
    description:
      "Pomáhame mladým rodinám získať ich vysnívané bývanie v moderných a zdravých drevodomoch.",
    url: "https://www.modernydom.com/about",
    siteName: "MODERNYDOM.COM",
    type: "website",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

const page = async (params) => {
  return (
    <>
      <PageBanner
        pageTitle={"O nás"}
        breadTitle={"O nás"}
        bgImage={"/img/other/bg.png"}
      />
      <ServicesTwoSection />
      <ContactInfoSection />
      <CompanySlider />
      {/* <ProcessSlider paddingTop={"0"} /> */}
      {/* <CompanySlider /> */}
      {/* <AwardsSection /> */}
      {/* <TestimonialSlider showPartners={0} /> */}
      {/* <CallToActionTwoSection /> */}
      <PartnersSlider bgStyle={"soft"} />
    </>
  );
};
export default page;
