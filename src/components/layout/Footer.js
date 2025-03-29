"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import AppData from "./../../../data";

const Footer = () => {
  const asPath = usePathname();

  return (
    <footer className="relative">
      {/* Background image – mil-bg-img, mil-parallax */}
      <img
        src="/img/photoImages/4.jpg"
        alt="image"
        className="absolute top-0 left-0 w-full h-full object-cover object-top mil-parallax"
        data-value-1="-25%"
        data-value-2="23%"
      />
      {/* Overlay */}
      <div className="absolute top-0 left-0 w-full h-full bg-dt-80" />

      {/* Main content container with custom vertical padding */}
      <div className="container mx-auto relative pt-[120px] pb-[90px] md:pt-[90px] md:pb-[60px]">
        {/* Background grid – ak potrebuješ presné pseudo-elementy, je potrebné doplniť custom CSS */}
        <div className="pointer-events-none absolute top-0 left-[30px] right-0 w-[calc(100%-60px)] h-full flex justify-center opacity-30 border-l border-r border-[#545454]" />

        {/* Row – rozdelenie do dvoch hlavných častí */}
        <div className="flex flex-wrap items-end">
          {/* Ľavá časť: Navigácia a adresy */}
          <div className="w-full lg:w-8/12">
            <div className="flex flex-wrap">
              <div className="w-full">
                {/* Footer navigácia */}
                <div className="relative flex pb-8 border-b border-lt-10 mb-[90px] uppercase">
                  <nav>
                    <ul className="flex space-x-4">
                      {AppData.footer.menu.map((item, key) =>
                        <li
                          key={`footer-menu-item-${key}`}
                          className={
                            (asPath.indexOf(item.link) !== -1 &&
                              item.link !== "/") ||
                            asPath === item.link
                              ? "text-accent font-bold"
                              : ""
                          }
                        >
                          <Link href={item.link}>
                            {item.label}
                          </Link>
                        </li>
                      )}
                    </ul>
                  </nav>
                </div>
              </div>

              {/* Adresné stĺpce – použité responzívne triedy */}
              <div className="w-full md:w-1/2 xl:w-1/4">
                <span className="block font-semibold uppercase text-light mb-[30px]">
                  Wills Point
                </span>
                <p className="text-sm text-light-soft mb-[30px]">
                  8619 S Wolcott Avenue <br />
                  Floor 202 <br />
                  Chicago, IL 60620 <br />
                  (773) 238 - 7162
                </p>
              </div>
              <div className="w-full md:w-1/2 xl:w-1/4">
                <span className="block font-semibold uppercase text-light mb-[30px]">
                  Chicago
                </span>
                <p className="text-sm text-light-soft mb-[30px]">
                  10233 Gaillard Lake Est <br />
                  Suite 420 <br />
                  Houston, TX 75169 <br />
                  (903) 560 - 9830
                </p>
              </div>
              <div className="w-full md:w-1/2 xl:w-1/4">
                <span className="block font-semibold uppercase text-light mb-[30px]">
                  Harriman
                </span>
                <p className="text-sm text-light-soft mb-[30px]">
                  5 Harriman Woods Dr <br />
                  Suite 702 <br />
                  New York, NY 10926 <br />
                  (570) 253 - 2853
                </p>
              </div>
              <div className="w-full md:w-1/2 xl:w-1/4">
                <span className="block font-semibold uppercase text-light mb-[30px]">
                  Largo
                </span>
                <p className="text-sm text-light-soft mb-[30px]">
                  1071 Donegan Rd <br />
                  Suite 1300 <br />
                  Florida, FL 33771 <br />
                  (727) 223 - 5371
                </p>
              </div>
            </div>
          </div>

          {/* Pravá časť: Footer logo */}
          <div className="w-full lg:w-4/12">
            <Link href="/">
              <div className="block mb-[30px]">
                <img
                  src={AppData.footer.logo.image}
                  alt={AppData.footer.logo.alt}
                  style={{ width: "130px" }}
                />
              </div>
            </Link>
          </div>
        </div>
      </div>

      {/* Footer spodná časť */}
      <div className="w-full">
        <div className="pt-[30px] pb-[15px] border-t border-lt-10 flex items-center justify-between flex-wrap">
          <p className="text-light-soft mb-[15px]">
            {AppData.footer.copy}
          </p>
          <ul className="text-light-soft mb-[15px] flex space-x-4">
            {AppData.social.map((item, key) =>
              <li key={`footer-social-item-${key}`}>
                <a href={item.link} target="_blank" rel="noopener noreferrer">
                  {item.title}
                </a>
              </li>
            )}
          </ul>
          <ul className="text-light-soft mb-[15px] flex space-x-4">
            <li>
              <a href="#.">Our App</a>
            </li>
            <li>
              <a href="#.">Sitemap</a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
