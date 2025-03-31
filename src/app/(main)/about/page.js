import PageBanner from "@/components/PageBanner";
import AwardsSection from "@/components/sections/Awards";
import CallToActionTwoSection from "@/components/sections/CallToActionTwo";
import ContactInfoSection from "@/components/sections/ContactInfo";
import ServicesTwoSection from "@/components/sections/ServicesTwo";
import CompanySlider from "@/components/sliders/Company";
import PartnersSlider from "@/components/sliders/Partners";
import ProcessSlider from "@/components/sliders/Process";
import TestimonialSlider from "@/components/sliders/Testimonial";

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
      <ProcessSlider paddingTop={"0"} />
      <CompanySlider />
      <PartnersSlider bgStyle={"soft"} />
      <AwardsSection />
      <TestimonialSlider showPartners={0} />
      <CallToActionTwoSection />
    </>
  );
};
export default page;
