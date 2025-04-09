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
        bgImage={"/img/other/bg.png"}
      />
      <ScrollWraper>
        <section>
          <div className="container mil-p-120-120">
            <div className="mil-background-grid mil-softened" />

            <div className="mil-center">
              <p className="mil-text-lg mil-up mil-mb-90">
                Our Projects harness design and technology to create places
                where <br /> people live, work, and heal.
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
