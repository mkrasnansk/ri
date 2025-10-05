"use client";

import { useState } from "react";
import { BsYoutube } from "react-icons/bs";

// import Data from "@/data/sections/awards.json";/

const Data = {
  title: "Rýchle odpovede",
  description:
    "Tu sme sa snažili zhrnúť často kladené otázky, aby ste rýchlo našli odpovede na to, čo vás najčastejšie zaujíma.",

  items: [
    {
      title: "Ako dlho trvá výstavba?",
      description:
        "Samotná výstavba domu trvá v priemere 3 až 5 mesiacov v závislosti od rozsahu a náročnosti projektu. Predchádza jej projektovanie, príprava pozemku a administratíva.",
    },
    {
      title: "Aké materiály sú použité?",
      options: {
        yt: "https://www.youtube.com/shorts/zn8JXm2-Kr8",
      },
      description:
        "Používame kvalitné a overené materiály s dôrazom na trvácnosť, ekológiu a energetickú efektivitu. Najčastejšie ide o drevo, sadrokartón, minerálnu izoláciu a paropriepustné fólie.",
    },
    {
      title: "Vybavujete aj stavebné povolenie?",
      description:
        "Áno, vieme vám pomôcť aj s vybavením stavebného povolenia. Zabezpečíme dokumentáciu a komunikáciu s úradmi, aby ste sa nemuseli zaťažovať byrokraciou.",
    },
    {
      title: "Staviate iba drevodomy?",
      description:
        "Našou špecializáciou sú nízkoenergetické drevodomy, no po dohode vieme realizovať aj murované stavby alebo kombinované riešenia podľa požiadaviek klienta.",
    },
    {
      title: "Kde všade staviame DREVOdomy?",
      description:
        "Sme hrdí na to, že naše DREVOdomy vyrastajú po celom Trenčianskom, Nitrianskom, Trnavskom a Bratislavskom kraji. Veríme, že každý región si zaslúži kvalitné, moderné a ekologické bývanie – preto sme tu, aby sme vám priniesli váš vysnívaný domov priamo tam, kde chcete žiť. Naša práca sa nekončí na hraniciach Slovenska. Vďaka európskej kvalite, rakúskemu certifikátu a bohatým skúsenostiam vám vieme priniesť váš nový domov aj priamo do Rakúska. Či už snívate o bývaní doma alebo za hranicami, s nami máte istotu, že váš DREVOdom bude spĺňať tie najvyššie štandardy kvality a pohodlia.",
    },
    {
      title: "Financovanie?",
      description:
        "Realizujeme stavby nielen cez hypotéky, ale aj prostredníctvom Štátneho fondu rozvoja bývania a samozrejme aj pri platbe v hotovosti. Spoločne nájdeme riešenie, ktoré bude pre vás najvýhodnejšie, a radi vás prevedieme celým procesom financovania.",
    },
    {
      title: "Je drevodom odolný voči požiaru?",
      options: {
        yt: "https://www.youtube.com/shorts/-O2BXlReebE",
      },
      description:
        "Moderné DREVOdomy spĺňajú všetky prísne normy protipožiarnej ochrany. Vďaka špeciálnym technológiám a kvalitným materiálom sú rovnako bezpečné ako murované stavby – a často ich aj prekonávajú.",
    },
    {
      title: "Cena DREVOdomu?",
      options: {
        yt: "https://www.youtube.com/shorts/x5Hw3XVm4XA",
      },
      description:
        "DREVOdom vás prekvapí nielen svojou kvalitou, ale aj cenou – je porovnateľná s klasickou murovanou stavbou. Rozdiel však pocítite v každodennom živote: v DREVOdome získavate vyšší štandard bývania, zdravšiu klímu a teplo domova, ktoré vám studený murovaný dom jednoducho neponúkne.",
    },
    {
      title: "Životnosť?",
      options: {
        yt: "https://www.youtube.com/shorts/IxtMvtyDByM",
      },
      description:
        "Správne navrhnutý a postavený DREVOdom má dlhú životnosť, porovnateľnú s inými stavebnými technológiami.",
    },
  ],
};

const FaqSection = () => {
  const [openFaq, setOpenFaq] = useState({ index: null, msg: "" });

  const handleItemOption = (option) => {
    if (option?.yt) {
      window.open(option.yt, "_blank");
    }
  };

  return (
    <>
      {/* Faq */}
      <section>
        <div className="container mil-p-120-90">
          <div className="mil-background-grid mil-softened"></div>

          <div className="row justify-content-between">
            <div className="col-lg-4">
              <div className="mil-mb-90">
                <h2 className="mil-upper mil-up mil-mb-30">{Data.title}</h2>
                <p
                  className="mil-up mil-mb-30"
                  dangerouslySetInnerHTML={{ __html: Data.description }}
                />
              </div>
            </div>
            <div className="col-lg-7 relative ">
              <div className="mil-hover-images mil-up">
                <ul>
                  {Data.items.map((item, key) => (
                    <li className="mil-up" key={`awards-item-${key}`}>
                      <a
                        className="mil-hover-item"
                        href="#."
                        onClick={(e) => {
                          e.preventDefault();
                          setOpenFaq({
                            index: key,
                            msg: item.description,
                            options: item?.options ?? null,
                          });
                        }}
                        data-src={item.image}
                      >
                        <div>
                          <span className="mil-h4">{item.title}</span>
                          {key == openFaq?.index && (
                            <div
                              onClick={() => handleItemOption(openFaq.options)}
                              className="fade-in bg-white  mil-mb-30 pt-4 px-4"
                            >
                              {openFaq.msg}
                              {!!openFaq.options && (
                                <BsYoutube className="inline mil-text-2xl mil-mr-2 text-red-600 " />
                              )}
                            </div>
                          )}
                        </div>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* advantages end */}
    </>
  );
};

export default FaqSection;
