import { CommingSoon } from "@/components/CommingSoon";
import ContactForm from "@/components/ContactForm";
import PageBanner from "@/components/PageBanner";
import Link from "next/link";

const Page = async ({ params }) => {
  return (
    <>
      <PageBanner
        pageTitle={"Radi sa porozprávame"}
        breadTitle={"Kontakt"}
        bgImage={"/img/other/bg.png"}
      />
      <section>
        <div className="container mil-p-120-60">
          <div className="mil-background-grid mil-softened" />

          <div className="row justify-content-between">
            <div className="col-lg-6">
              <div className="mil-mb-90">
                <h2 className="mil-upper mil-up mil-mb-30">Informácie</h2>
                <p className="mil-up mil-mb-40">
                  Je dávno overeným faktom, že čitateľa pri pohľade na jej
                  rozloženie rozptyľuje čitateľný obsah stránky. Zmyslom
                  používania Lorem Ipsum je, že má viac-menej normálne
                  rozloženie písmen.
                </p>
              </div>
            </div>
            <div className="col-lg-4 mil-relative">
              <div className="mil-contact-sidebar">
                {/* <img
                  src="img/photo/2.jpg"
                  alt="img"
                  style={{
                    width: "100%",
                    height: "200px",
                    objectFit: "cover",
                    objectPosition: "0 -60px",
                  }}
                  className="mil-mb-30"
                /> */}

                <div className="mil-sidebar-info">
                  <h6 className="mil-upper mil-up mil-mb-30">Ústredie</h6>
                  <ul className="mil-list mil-dark mil-up mil-mb-30">
                    <li>Slovensko</li>
                    <li>Nitra - Staré Mesto</li>
                    <li>949 01, Kasárenská 1646/2</li>
                  </ul>
                  <h6 className="mil-upper mil-up mil-mb-30">Telefón</h6>
                  <ul className="mil-list mil-dark mil-up mil-mb-30">
                    <li>
                      <a href="tel:+421901721501"> 0901 721 501</a>
                    </li>
                  </ul>
                  <h6 className="mil-upper mil-up mil-mb-30">Email</h6>
                  <ul className="mil-list mil-dark mil-up mil-mb-30">
                    <li>
                      <a href="mailto:modernydom.com@gmail.com">
                        modernydom.com@gmail.com
                      </a>
                    </li>
                  </ul>
                  <h6 className="mil-upper mil-up mil-mb-30">Sme tu pre vás</h6>
                  <ul className="mil-list mil-dark mil-up">
                    <li>Po - Pia: 8.00 - 18.00</li>
                    <li>
                      <div className="flex gap-1">
                        <div>So - Ne: </div>
                        <span className="text-red-500">ZATVORENÉ</span>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="col-lg-7"></div>
          </div>
        </div>
      </section>
      <div className="mil-map-frame mil-up">
        <div className="mil-map">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3513.345074640015!2d18.10148227699579!3d48.31928133849306!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x476b3ec4ccc5974f%3A0x21eeb69f54d65b5b!2zMiwgS2Fzw6FyZW5za8OhIDE2NDYvOCwgQ2hyZW5vdsOhLCA5NDkgMDEgTml0cmEsIFNsb3ZlbnNrbw!5e1!3m2!1ssk!2sus!4v1745048948371!5m2!1ssk!2sus"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
      <section className="mil-relative">
        <div className="container mil-p-120-30">
          <div className="mil-background-grid mil-softened"></div>
          <div className="row justify-content-between">
            <div className="col-lg-4">
              <div className="mil-mb-90">
                <h2 className="mil-upper mil-up mil-mb-30">
                  Radi sa porozprávame{" "}
                </h2>
                <p className="mil-up mil-mb-30">
                  Máte otázku? Pošlite nám správu, aby ste mohli začať
                  konverzáciu - alebo kliknite na začať projekt vyššie a
                  odošlite nám rovno vašu predstavu.
                </p>
                <div className="mil-divider-lg mil-up mil-mb-30"></div>
                <p className="mil-up mil-mb-30">
                  Máte záujem pripojiť sa k tímu? Pozrite si naše aktuálne voľné
                  miesta.
                </p>
                <div className="mil-up">
                  <Link href="/team/work" className="mil-link mil-upper">
                    Pridajte sa k nám{" "}
                    <span className="mil-arrow">
                      <img src="/img/icons/1.svg" alt="arrow" />
                    </span>
                  </Link>
                </div>
              </div>
            </div>
            <div className="col-lg-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
export default Page;
