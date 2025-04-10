import { HIcon } from "@/components/HIcon";
import PageBanner from "@/components/PageBanner";
import { ScrollWraper } from "@/components/sections/ScrollWraper";
import { servicesA } from "@/data/servicesA/data";
import Link from "next/link";

const page = async ({ params }) => {
  return (
    <>
      <PageBanner
        pageTitle={"Služby"}
        breadTitle={"Služby"}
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
                    Možnosti našich služieb
                  </span>
                  <p className="mil-text-lg mil-up">
                    V našom katalógu služieb nájdete komplexné riešenia, ktoré
                    posunú váš projekt na úplne novú úroveň. Spájame bohaté
                    skúsenosti a moderné technológie, aby sme vám ponúkli
                    profesionálne poradenstvo a podporu v oblastiach, ako je
                    financovanie, hľadanie pozemku, vybavovanie stavebných
                    povolení a ďalšie. Naše služby sú navrhnuté s dôrazom na
                    kvalitu, efektivitu a precíznosť, čo vám pomôže prekonať
                    administratívne aj technické výzvy a zabezpečiť úspešnú
                    realizáciu vašej investície. S nami získate spoľahlivého
                    partnera, ktorý sa postará o každý detail – od finančného
                    poradenstva cez projektový manažment až po finálnu
                    realizáciu, aby vaše stavebné sny ožili v najvyššej kvalite.
                  </p>
                </div>
              </div>
            </div>

            <div className="mil-center mil-mb-90">
              <span className="mil-suptitle mil-upper mil-up mil-mb-30">
                Naša ponuka
              </span>
              <h2 className="mil-upper mil-up">Naše služby</h2>
            </div>

            <div className="row">
              {servicesA.map((item, key) => (
                <div className="col-lg-4 mil-up" key={`services-item-${key}`}>
                  <Link
                    href={`/catalog/services/${item.id}`}
                    className="mil-service-card mil-mb-30"
                  >
                    <div className="mil-card-number">
                      {key < 10 ? "0" + (key + 1) + "." : key + 1 + "."}
                    </div>
                    <div className="mil-center min-h-[260px] ">
                      <div className="mil-icon  mil-mb-30 ">
                        {item.icon === "finance" && (
                          <HIcon
                            icon="BanknotesIcon"
                            classNames="w-fit h-10 text-black"
                          />
                        )}
                        {item.icon === "land" && (
                          <HIcon
                            icon="MagnifyingGlassIcon"
                            classNames="w-fit h-10 text-black"
                          />
                        )}
                        {item.icon === "permit" && (
                          <HIcon
                            icon="DocumentTextIcon"
                            classNames="w-fit h-10 text-black"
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
