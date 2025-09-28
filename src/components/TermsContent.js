"use client";
import React, { useEffect, useState } from "react";
import { ScrollWraper } from "./sections/ScrollWraper";
import { ScrollAnimation } from "./common/ScrollAnimation";
import Link from "next/link";

export const TermsContent = () => {
  const [agreed, setAgreed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    ScrollAnimation();
  }, []);

  useEffect(() => {
    const v = localStorage.getItem("md_consent");
    if (v === "accepted") setSaved(true);
  }, []);

  const handleAccept = async () => {
    setLoading(true);
    try {
      // uložíme lokálne (rýchla UX)
      localStorage.setItem("md_consent", "accepted");

      // odošleme súhlas na server (voliteľné: ulož do DB)
      await fetch("/api/consent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "consent_given",
          timestamp: new Date().toISOString(),
        }),
      });

      setSaved(true);
    } catch (err) {
      console.error("Consent save error", err);
      alert("Chyba pri ukladaní súhlasu. Skús neskôr.");
    } finally {
      setLoading(false);
    }
  };

  if (saved) {
    return (
      <ScrollWraper>
        <div className="   w-full">
          <div className="flex flex-col gap-2 w-full p-5 xl:max-w-3xl ">
            <div className="  ">
              <div className="">
                <span
                  className="mil-suptitle mil-upper mil-light mil-up mil-mb-30 mil-p-120-0"
                  dangerouslySetInnerHTML={{ __html: "Zmluvné podmienky" }}
                />
              </div>
            </div>

            <p className="mb-4">
              Už ste udelili súhlas so spracovaním údajov potrebných pre
              komunikáciu a riešenie výstavby. Ak chcete súhlas odvolať,
              kontaktujte nás (kontakt nájdete nižšie).
            </p>
            <div className="mil-footer-navigation mil-up mil-mb-90">
              <nav>
                <ul>
                  <li key={`footer-menu-item-1`} className=" mil-active">
                    <Link href="/">Späť na domov</Link>
                  </li>
                </ul>
              </nav>
            </div>
          </div>
        </div>
      </ScrollWraper>
    );
  }

  return (
    <ScrollWraper>
      <div className="   w-full">
        <div className="flex flex-col gap-2 w-full p-5 xl:max-w-3xl ">
          <div className="  ">
            <div className="">
              <span
                className="mil-suptitle mil-upper mil-light mil-up mil-mb-30 mil-p-120-0"
                dangerouslySetInnerHTML={{ __html: "Zmluvné podmienky" }}
              />
            </div>
          </div>

          <section className="p-6 mil-up">
            <h6 className="text-lg font-medium mb-2 mil-upper">
              Účel spracovania
            </h6>
            <p className="mb-2 ">
              Osobné údaje (meno a priezvisko, telefónne číslo, e-mail) získané
              od záujemcu o kontakt alebo prihláseného používateľa používame
              výlučne na účely komunikácie, spracovania a koordinácie výstavby,
              poskytovania služieb súvisiacich so stavbou drevodomov a dohody o
              realizácii diela.
            </p>
          </section>

          <section className="mb-6 mil-up">
            <h6 className="text-lg font-medium mb-2 mil-upper">
              Rozsah údajov
            </h6>
            <ul className="list-disc ml-6 ">
              <li>Meno a priezvisko</li>
              <li>Telefónne číslo</li>
              <li>Emailová adresa</li>
            </ul>
          </section>

          <section className="mb-6 mil-up">
            <h6 className="text-lg font-medium mb-2 mil-upper">
              Právny základ
            </h6>
            <p>
              Právnym základom spracovania je váš dobrovoľný súhlas (na účel
              komunikácie a realizácie projektu) a zároveň spracovanie je
              nevyhnutné na kroky vykonané pred uzavretím zmluvy a následné
              plnenie zmluvy.
            </p>
          </section>

          <section className="mb-6 mil-up">
            <h6 className="text-lg font-medium mb-2 mil-upper">
              Doba uchovávania
            </h6>
            <p>
              Údaje uchovávame len po dobu nevyhnutnú na splnenie účelu
              (príprava, realizácia a záručné obdobie), pokiaľ nie je uložená
              zákonná povinnosť dlhšieho uloženia. V prípade odvolania súhlasu
              údaje vymažeme, pokiaľ ich ďalšie spracovanie nie je založené na
              inom právnom základe.
            </p>
          </section>

          <section className="mb-6 mil-up">
            <h6 className="text-lg font-medium mb-2 mil-upper">
              Práva dotknutej osoby
            </h6>
            <p className="mb-2">
              Ako dotknutá osoba máte právo požadovať prístup k údajom, opravu,
              vymazanie (\"právo byť zabudnutý\"), obmedzenie spracovania,
              prenositeľnosť údajov a podať námietku proti spracovaniu. Tiež
              máte právo podať sťažnosť dozorovému orgánu.
            </p>
          </section>

          <section className="mb-6 mil-up">
            <h6 className="text-lg font-medium mb-2 mil-upper">
              Kontaktné údaje správcu
            </h6>
            <p className="mb-2">
              ri house, s.r.o.
              <br />
              Email: modernydom.com@gmail.com
              <br />
              Tel: 0901 721 501
            </p>
          </section>
        </div>
      </div>
    </ScrollWraper>
  );
};
