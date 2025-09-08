import ContactForm from "@/components/ContactForm";
import ContactWorkForm from "@/components/ContactWorkForm";
import PageBanner from "@/components/PageBanner";
import React from "react";

const data = {
  title: "Hľadáme šikovné posily do tímu",
  subtitle:
    "Ste skúsený profesionál alebo stavebná partia a máte záujem o spoluprácu? Ozvite sa nám – radi sa s vami spojíme a prediskutujeme možnosti výpomoci na našich projektoch.",

  posts: [
    {
      title: "Subdodávka murárskych prác",
      description:
        "Hľadáme skúsené murárske partie na dlhodobú spoluprácu pri realizácii základových dosiek, priečok a nosných konštrukcií.",
    },
    {
      title: "Montáž drevo<span class='lowercase'>domov</span> a prefabrikovaných prvkov",
      description:
        "Ponúkame spoluprácu pre montážne firmy pri realizácii nízkoenergetických drevo<span class='lowercase'>domov</span> z našich prefabrikovaných panelov.",
    },
    {
      title: "Spolupráca pre elektrikárov a inštalatérov",
      description:
        "Hľadáme certifikovaných externistov pre kompletné elektroinštalácie a vodoinštalácie v rodinných domoch a malých developerských projektoch.",
    },
    {
      title: "Doprava a zemné práce",
      description:
        "Radi nadviažeme kontakt s firmami ponúkajúcimi zemné práce, výkopové práce a nákladnú dopravu stavebných materiálov.",
    },
  ],
};

const Page = () => {
  return (
    <>
      <PageBanner
        pageTitle={"Pridajte sa k nám"}
        breadTitle={"Pridajte sa k nám"}
        bgImage={"/img/other/bg.png"}
      />

      <section>
        <div className="container mil-p-120-30">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="mil-center mil-mb-30">
                <span className="mil-suptitle mil-upper mil-up mil-mb-30">
                  Spolupráca, na ktorú sa môžete spoľahnúť
                </span>
                <p className="mil-text-lg mil-up">
                  Hľadáme spoľahlivých a šikovných partnerov, ktorí zdieľajú
                  rovnaké hodnoty – kvalitne odvedená práca, férový prístup a
                  zodpovednosť. Sme stavebná firma, ktorá rastie, a preto radi
                  rozšírime náš tím o externé stavebné partie, remeselníkov či
                  samostatných odborníkov, ktorí hľadajú dlhodobejšiu spoluprácu
                  alebo výpomoc na konkrétnych projektoch. Ak ste profík vo
                  svojom odbore a hľadáte stabilného partnera, s ktorým sa dá
                  rozumne dohodnúť, ozvite sa nám. Spolu môžeme vytvárať stavby,
                  na ktoré budeme všetci hrdí.
                </p>
              </div>
              <div className="mil-divider-lg mil-up mil-mb-120 " />
            </div>
          </div>
          <div className="mil-background-grid mil-softened" />
          <div className="row justify-content-between">
            <div className="col-lg-7">
              {data.posts.length && (
                <>
                  {data.posts.map((item, key) => (
                    <div key={`service-description2-${key}`}>
                      <div>
                        <span className="mil-suptitle mil-upper mil-up mil-mb-10">
                          {item.title}
                        </span>
                        <div
                          className="mil-text mil-up mil-mb-60"
                          dangerouslySetInnerHTML={{ __html: item.description }}
                        />
                      </div>
                    </div>
                  ))}
                </>
              )}
            </div>
          </div>
        </div>
      </section>
      <section className="mil-relative">
        <div className="container mil-p-120-30">
          <div className="mil-background-grid mil-softened"></div>
          <div className="row justify-content-between">
            <div className="col-lg-4">
              <div className="mil-mb-90">
                <h2 className="mil-upper mil-up mil-mb-30">{data.title}</h2>
                <p className="mil-up mil-mb-30">{data.subtitle}</p>
                <div className="mil-divider-lg mil-up mil-mb-30"></div>
              </div>
            </div>
            <div className="col-lg-7">
              <ContactWorkForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
export default Page;
