import { Project } from "@/components/calc/Project";
import { SelectCatalogPodoris } from "@/components/calc/SelectCatalogPodoris";
import PageBanner from "@/components/PageBanner";
import { ScrollWraper } from "@/components/sections/ScrollWraper";

const Page = async ({ params }) => {
  return (
    <>
      <PageBanner
        pageTitle={"Nový projekt"}
        breadTitle={
          <div className="uppercase gap-1">
            <span>Projekt</span>{" "}
          </div>
        }
        bgImage={"/img/other/bg.png"}
      />
      <ScrollWraper>
        <section>
          <div className="container mil-p-120-90">
            <div className="mil-background-grid mil-softened" />

            <div className="row justify-content-center">
              <div className="col-lg-8">
                <div className="mil-center mil-mb-120">
                  <span className="mil-suptitle mil-upper mil-up mil-mb-30">
                    Vyskladajte si svoj dom
                  </span>
                  <p className="mil-text-lg mil-up">
                    Pomocou našej aplikácie si môžete vyskladať svoj dom presne
                    podľa vašich predstáv. Vyberte si z našich projektov, alebo
                    si navrhnite svoj vlastný. Naša aplikácia vám umožní
                    prispôsobiť si každý detail vášho nového domova. Od výberu
                    materiálov, cez rozloženie miestností.
                  </p>
                </div>
              </div>
            </div>

            <div className="mil-center mil-mb-90">
              <span className="mil-suptitle mil-upper mil-up mil-mb-30">
                Naša ponuka z Katalógu
              </span>
              <SelectCatalogPodoris />
            </div>
            <div className="mil-center mil-mb-90">
              <span className="mil-suptitle mil-upper mil-up mil-mb-30">
                Alebo si pôdoris navrhnite sami
              </span>
              <div className="flex justify-center">
                <Project />
              </div>
            </div>
          </div>
        </section>
      </ScrollWraper>
    </>
  );
};
export default Page;
