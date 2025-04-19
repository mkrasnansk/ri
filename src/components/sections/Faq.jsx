"use client";

import { useState } from "react";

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
  ],
};

const FaqSection = () => {
  const [openFaq, setOpenFaq] = useState({ index: null, msg: "" });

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
                          setOpenFaq({ index: key, msg: item.description });
                        }}
                        data-src={item.image}
                      >
                        <div>
                          <span className="mil-h4">{item.title}</span>
                          {key == openFaq?.index && (
                            <div className="fade-in bg-white  mil-mb-30 pt-4 px-4">
                              {openFaq.msg}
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
