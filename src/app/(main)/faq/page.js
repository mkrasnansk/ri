import PageBanner from "@/components/PageBanner";
import FaqSection from "@/components/sections/Faq";
import { ScrollWraper } from "@/components/sections/ScrollWraper";

const Page = async ({ params }) => {
  return (
    <>
      <PageBanner
        pageTitle={"Často kladené otázky"}
        breadTitle={<div className="uppercase gap-1">FAQ</div>}
        bgImage={"/img/other/bg.png"}
      />
      <ScrollWraper>
        <FaqSection />
      </ScrollWraper>
    </>
  );
};
export default Page;
