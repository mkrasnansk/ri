import PageBanner from "@/components/PageBanner";
import ProjectsMasonry from "@/components/ProjectsMasonry";
import { ScrollWraper } from "@/components/sections/ScrollWraper";
import AppData from "../../../../data";
import { projects } from "@/data/projects/data";

const Page = async ({ params }) => {
  return (
    <>
      <PageBanner
        pageTitle={"Projekty"}
        breadTitle={"Galéria projektov"}
        bgImage={"/img/galery/roof1/3.jpg"}
        position="bottom"
      />
      <ScrollWraper>
        <section>
          <div className="container mil-p-120-120">
            <div className="mil-background-grid mil-softened" />

            <div className="mil-center">
              <span className="mil-suptitle mil-upper mil-up mil-mb-30">
                Naše projekty
              </span>
              <p className="mil-text-lg mil-up mil-mb-90 text- ">
                Naše projekty spájajú moderný dizajn s inovatívnymi
                technológiami, aby sme vytvárali domovy, kde rodiny nachádzajú
                pohodlie, bezpečie a priestor pre spoločné zážitky. Zameriavame
                sa na zdravé a funkčné riešenia, ktoré podporujú vzájomné vzťahy
                a vytvárajú ideálne prostredie pre rast, oddych aj všedný
                rodinný život.
              </p>
            </div>

            <ProjectsMasonry
              projects={projects}
              categories={AppData.projects.categories}
            />
          </div>
        </section>
      </ScrollWraper>
    </>
  );
};
export default Page;
