"use client";
import { useEffect } from "react";
import Link from "next/link";
import Header from "./../components/layout/Header";
import { ScrollAnimation } from "@/components/common/ScrollAnimation";

const NotFound = () => {
  useEffect(() => {
    ScrollAnimation();
  }, []);
  return (
    <>
      <Header layout={"default"} />

      {/* content */}
      <div id="content">
        {/* 404 */}
        <section className="mil-banner mil-relative">
          <img
            src="/img/covers/1920_1280_light.png"
            className="mil-bg-img mil-scale"
            data-value-1=".4"
            data-value-2="1.4"
            alt="image"
          />

          <div className="mil-overlay " />

          <div className="container">
            <div className="mil-background-grid mil-top-space" />

            <div className="mil-banner-content">
              <div className="row align-items-end justify-content-between">
                <div className="col-xl-5">
                  <div className="mil-sm-center mil-mb-90">
                    <span className="mil-suptitle mil-light mil-upper mil-mb-60">
                      Stranka neexistuje
                    </span>
                    <h1 className="mil-upper mil-light mil-mb-60">
                      Chyba <span className="mil-marker mil-dark">404</span>
                    </h1>
                    <p className="mil-light-soft mil-mb-60">
                      Stránka, ktorú hľadáte, neexistuje, možno bola presunutá
                      alebo úplne odstránená.
                    </p>
                    <Link href="/" className="mil-button">
                      Spät domov
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* 404 end */}
      </div>
      {/* content */}
    </>
  );
};
export default NotFound;
