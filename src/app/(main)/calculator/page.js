import { Project } from "@/components/calc/Project";
import { SelectCatalogPodoris } from "@/components/calc/SelectCatalogPodoris";
import PageBanner from "@/components/PageBanner";
import { ScrollWraper } from "@/components/sections/ScrollWraper";

const Page = async () => {
  return (
    <>
      <PageBanner
        pageTitle={"Nový projekt"}
        breadTitle={
          <div className="uppercase gap-1">
            <span>Projekt</span>{" "}
          </div>
        }
        bgImage={"/img/galery/services/stavebne.jpg"}
      />
      <ScrollWraper>
        <section>
          <Project />
          <div className="flex flex-col items-center justify-center">
            <div className="w-4/5">
              <div className="mil-divider-lg mil-up mil-mb-60" />
            </div>
            <div className="mil-center mil-mb-90">
              <span className="mil-suptitle mil-upper mil-up mil-mb-30">
                Naša ponuka z Katalógu
              </span>
              <SelectCatalogPodoris />
            </div>
          </div>
        </section>
      </ScrollWraper>
    </>
  );
};
export default Page;
