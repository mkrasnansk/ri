import PageBanner from "@/components/PageBanner";
import { ScrollWraper } from "@/components/sections/ScrollWraper";
import { accessories } from "@/data/accessories/data";
import Link from "next/link";

const page = async ({ params }) => {
  return (
    <>
      <PageBanner
        pageTitle={"Rozšírenia výstavby"}
        breadTitle={"Rozšírenia výstavby"}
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
                    Moderná a precízna výstavba
                  </span>
                  <p className="mil-text-lg mil-up">
                    V našom katalógu doplnkov nájdete jedinečné prvky, ktoré
                    posunú každý projekt na novú úroveň. Spájame tradičné
                    remeslo s modernými technológiami, aby sme vám priniesli
                    produkty, akými sú precízne vyhotovené základové dosky,
                    elegantné ploty či rôzne typy striech. Každý z týchto
                    doplnkov je navrhnutý s dôrazom na kvalitu, estetiku a
                    funkčnosť, aby dokonale doplnil vaše stavebné diela a
                    zabezpečil ich trvácnosť. S nami získate istotu, že každý
                    detail – od základov až po strešné krytiny – prispieva k
                    vytvoreniu harmonického a moderného priestoru, ktorý spĺňa
                    najvyššie očakávania.
                  </p>
                </div>
              </div>
            </div>

            <div className="mil-center mil-mb-90">
              <span className="mil-suptitle mil-upper mil-up mil-mb-30">
                Naša ponuka
              </span>
              <h2 className="mil-upper mil-up">Stavba</h2>
            </div>

            <div className="row">
              {accessories.map((item, key) => (
                <div className="col-lg-4 mil-up" key={`services-item-${key}`}>
                  <Link
                    href={`/catalog/accessories/${item.id}`}
                    className="mil-service-card mil-mb-30"
                  >
                    <div className="mil-card-number">
                      {key < 10 ? "0" + (key + 1) + "." : key + 1 + "."}
                    </div>
                    <div className="mil-center min-h-[260px]">
                      <div className="mil-icon  mil-mb-30 ">
                        {item.icon === "plate" && (
                          <img
                            src="/img/icons/plate.svg"
                            alt={item.title}
                            className="w-fit h-10"
                          />
                        )}
                        {item.icon === "roof1" && (
                          <img
                            src="/img/icons/roof1.svg"
                            alt={item.title}
                            className="w-fit h-10"
                          />
                        )}
                        {item.icon === "fence" && (
                          <img
                            src="/img/icons/fence.svg"
                            alt={item.title}
                            className="w-fit h-10"
                          />
                        )}

                        {/* <img src={item.icon} alt={item.title} /> */}
                      </div>
                      <h4 className="mil-upper mil-mb-20">{item.title}</h4>
                      <div className="mil-divider-sm mil-mb-20" />
                      <p className="mil-service-text">{item.short}</p>
                      <div className="mil-go-buton mil-icon mil-icon-lg mil-icon-accent-bg">
                        <img src="/img/icons/1.svg" alt="icon" />
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>
      </ScrollWraper>
    </>
  );
};
export default page;
