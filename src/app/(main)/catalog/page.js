import { HIcon } from "@/components/HIcon";
import PageBanner from "@/components/PageBanner";
import { ScrollWraper } from "@/components/sections/ScrollWraper";
import { services } from "@/data/services/data";
import Image from "next/image";
import Link from "next/link";

const page = async ({ params }) => {
  return (
    <>
      <PageBanner
        pageTitle={"Katalóg"}
        breadTitle={
          <div className="uppercase gap-1">
            <span>Zoznam</span>{" "}
            <span
              className="font-bold text-[14px]"
              style={{ color: "#bcff00" }}
            >
              DREVO
            </span>
            <span className="lowercase ">domov</span>
          </div>
        }
        bgImage={"/img/galery/services/finance.jpg"}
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
                  <p className="mil-text-sm mil-up">
                    Naša stavebná firma sa zameriava na moderné projekty, pri
                    ktorých staviame na poctivé remeslo, kvalitné materiály a
                    dôslednú kontrolu každého detailu. Presnosť spracovania,
                    rýchlosť výstavby, logistika a kontrola kvality výroby v
                    našich montážnych halách sú oveľa efektívnejšie než pri
                    bežnej výstavbe na mieste staveniska. Vďaka tomu
                    zabezpečujeme stabilne vysokú úroveň kvality a plynulý
                    priebeh výstavby, či už ide o Bratislavu, Nitru, Topoľčany,
                    Trenčín, Kittsee alebo iné mestá po celom Slovensku. Naším
                    cieľom je dodať estetické, funkčné a trvácne stavby, ktoré
                    dokonale zodpovedajú vašim predstavám. Veríme, že moderné
                    technológie a poctivé remeslo sú základom dlhotrvajúcej
                    spokojnosti aj hodnoty každého projektu.
                  </p>
                </div>
              </div>
            </div>

            <div className="mil-center mil-mb-90">
              <span className="mil-suptitle mil-upper mil-up mil-mb-30">
                Naša ponuka
              </span>
              <h2 className="mil-upper mil-up">
                Montované{" "}
                <span className="mil-accent  drop-shadow-[0_0.2px_0.2px_#333]">
                  drevo
                </span>
                <span className="text-[18px] md:text-[30px] lowercase">
                  domy
                </span>
              </h2>
            </div>

            <div className="row">
              {services.map((item, key) => (
                <div className="col-lg-4 mil-up" key={`services-item-${key}`}>
                  <Link
                    href={`/catalog/${item.id}`}
                    className="mil-service-card mil-mb-30"
                  >
                    <div className="mil-card-number">
                      {key < 10 ? "0" + (key + 1) + "." : key + 1 + "."}
                    </div>
                    <div className="mil-center min-h-[260px] ">
                      <div className="mil-icon  mil-mb-30 ">
                        {item.icon === 2 && (
                          <Image
                            src="/img/icons/homedouble.svg"
                            alt={item.title}
                            className="w-fit h-10"
                            width={40}
                            height={40}
                          />
                        )}
                        {item.icon === 3 && (
                          <Image
                            src="/img/icons/hometriple.svg"
                            alt={item.title}
                            className="w-fit h-10"
                            width={40}
                            height={40}
                          />
                        )}

                        {item.icon === 1 && (
                          <div className="mil-icon-lg">
                            <HIcon
                              icon="HomeIcon"
                              classNames="w-fit h-10 text-black"
                            />
                          </div>
                        )}
                        {item.icon === "1m" && (
                          <div className="mil-icon-lg">
                            <HIcon
                              icon="HomeModernIcon"
                              classNames="w-fit h-10 text-black"
                            />
                          </div>
                        )}
                        {/* <img src={item.icon} alt={item.title} /> */}
                      </div>
                      <h4 className="mil-upper mil-mb-20">{item.title}</h4>
                      <div className="mil-divider-sm mil-mb-20" />
                      <p className="mil-service-text ">{item.short}</p>
                      <div className="mil-go-buton mil-icon mil-icon-lg mil-icon-accent-bg">
                        <Image
                          src="/img/icons/1.svg"
                          alt="icon"
                          width={40}
                          height={40}
                        />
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
