import PageBanner from "@/components/PageBanner";
import ContactInfoSection from "@/components/sections/ContactInfo";
import ServicesTwoSection from "@/components/sections/ServicesTwo";
import CompanySlider from "@/components/sliders/Company";
import PartnersSlider from "@/components/sliders/Partners";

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
