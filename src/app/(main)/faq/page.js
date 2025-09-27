import PageBanner from "@/components/PageBanner";
import FaqSection from "@/components/sections/Faq";
import { ScrollWraper } from "@/components/sections/ScrollWraper";
import Image from "next/image";

const Page = async ({ params }) => {
  return (
    <>
      <PageBanner
        pageTitle={"Často kladené otázky"}
        breadTitle={<div className="uppercase gap-1">FAQ</div>}
        bgImage={"/img/other/bg.png"}
      />
      <ScrollWraper>
        <div className="flex flex-col justify-center items-center gap-2">
          <FaqSection />
          <div className=" relative flex  w-[600px] h-[315px] ">
            <Image
              src="/formeta.png"
              alt="Background"
              fill
              style={{ objectFit: "cover" }}
              quality={100}
            />
          </div>
        </div>
      </ScrollWraper>
    </>
  );
};
export default Page;
