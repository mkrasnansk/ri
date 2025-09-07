"use client";
import { usePathname } from "next/navigation";
import Header from "./layout/Header";
import TimerModule from "./TimerModule";
import { useEffect } from "react";
import { ScrollAnimation } from "./common/ScrollAnimation";

export const CommingSoon = () => {
  const pathname = usePathname();

  useEffect(() => {
    ScrollAnimation();
  }, []);
  return (
    <>
      <Header layout={"default"} />

      <div id="content">
        <section className="mil-banner mil-relative">
          <img
            src="/img/covers/1920_1280_light.png"
            className="mil-bg-img mil-scale"
            data-value-1=".4"
            data-value-2="1.4"
            alt="image"
          />

          <div className="mil-overlay" />

          <div className="container">
            <div className="mil-background-grid mil-top-space" />

            <div className="mil-banner-content">
              <div className="row align-items-end justify-content-between">
                <div className="col-xl-5">
                  <div className="mil-sm-center mil-mb-90">
                    <span className="mil-suptitle mil-light mil-upper mil-mb-60">
                      <span className="mil-accent">Pripravujeme</span> novú
                      stránku
                    </span>
                    <h1 className="mil-upper mil-light mil-mb-60">
                      Staviame
                      <br />
                      základy
                    </h1>
                    <p className="mil-light-soft">
                      Už čoskoro vás čaká nezabudnuteľná skúsenosť s našou novou
                      webovou stránkou! Vďaka vylepšenej komunikácii a novým
                      nástrojom vám dokážeme ešte intenzívnejšie pomáhať pri
                      ceste za vysnívaným bývaním. Tešíme sa, že budeme môcť
                      stáť pri zrode vášho nového života v novom dome a spravíme
                      všetko pre to, aby sa vaše sny o bývaní stali
                      skutočnosťou.
                    </p>
                  </div>
                </div>
                <div className="col-xl-5">
                  <p className="mil-light-soft mil-timer-text mil-mb-30">
                    Pripravujeme spustenie:
                  </p>

                  <TimerModule />
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};
