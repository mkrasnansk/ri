"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import AppData from "./../../../data";
import Image from "next/image";

const Footer = () => {
  const asPath = usePathname();

  return (
    <footer className="mil-relative">
      <img
        src="/img/photo/o2.jpg"
        className="mil-bg-img mil-parallax"
        alt="image"
        style={{ objectPosition: "top" }}
        data-value-1="-25%"
        data-value-2="23%"
      />

      <div className="mil-overlay" />
      <div className="container mil-p-120-90">
        <div className="mil-background-grid" />

        <div className="row align-items-end">
          <div className="col-lg-8">
            <div className="row">
              <div className="col-12">
                <div className="mil-footer-navigation mil-up mil-mb-90">
                  <nav>
                    <ul>
                      {AppData.footer.menu.map((item, key) => (
                        <li
                          key={`footer-menu-item-${key}`}
                          className={
                            (asPath.indexOf(item.link) != -1 &&
                              item.link != "/") ||
                            asPath == item.link
                              ? "mil-active"
                              : ""
                          }
                        >
                          <Link href={item.link}>{item.label}</Link>
                        </li>
                      ))}
                    </ul>
                  </nav>
                </div>
              </div>
              <div className="col-md-6 col-lg-6 col-xl-3">
                <span className="mil-suptitle mil-light mil-upper mil-up mil-mb-30">
                  Najdete nás v Nitre
                </span>
                <p className="mil-text-sm mil-up mil-light-soft mil-mb-30">
                  ri house, s.r.o. <br />
                  Kasárenská 25/2, Chrenová
                  <br />
                  949 01 - Nitra <br />
                  <a href="tel:+421901721501"> 0901 721 501</a> <br />
                  <a href="mailto:modernydom.com@gmail.com">
                    modernydom.com@gmail.com
                  </a>
                </p>
              </div>
              {/* <div className="col-md-6 col-lg-6 col-xl-3">
                <span className="mil-suptitle mil-light mil-upper mil-up mil-mb-30">
                  Chicago
                </span>
                <p className="mil-text-sm mil-up mil-light-soft mil-mb-30">
                  10233 Gaillard Lake Est <br />
                  Suite 420 <br />
                  Houston, TX 75169 <br />
                  (903) 560 - 9830
                </p>
              </div> */}
              {/* <div className="col-md-6 col-lg-6 col-xl-3">
                <span className="mil-suptitle mil-light mil-upper mil-up mil-mb-30">
                  Harriman
                </span>
                <p className="mil-text-sm mil-up mil-light-soft mil-mb-30">
                  5 Harriman Woods Dr <br />
                  Suite 702 <br />
                  New York, NY 10926 <br />
                  (570) 253 - 2853
                </p>
              </div> */}
              {/* <div className="col-md-6 col-lg-6 col-xl-3">
                <span className="mil-suptitle mil-light mil-upper mil-up mil-mb-30">
                  Largo
                </span>
                <p className="mil-text-sm mil-up mil-light-soft mil-mb-30">
                  1071 Donegan Rd <br />
                  Suite 1300 <br />
                  Florida, FL 33771 <br />
                  (727) 223 - 5371
                </p>
              </div> */}
            </div>
          </div>
          <div className="col-lg-4">
            <Link href="/" className="mil-footer-logo mil-up mil-mb-30">
              <Image
                src={AppData.footer.logo.image}
                alt={AppData.footer.logo.alt}
                width={200}
                height={60}
                style={{ width: "200px", height: "auto" }}
                quality={50}
                
              />
            </Link>
          </div>
        </div>
      </div>
      <div className="container-fluid">
        <div className="mil-footer-bottom">
          <p className="mil-light-soft mil-mb-15">{AppData.footer.copy}</p>
          <ul className="mil-light-soft mil-mb-15">
            {AppData.social.map((item, key) => (
              <li key={`footer-social-item-${key}`}>
                <a href={item.link} target="_blank">
                  {item.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
