"use client";

import { cn } from "@/libs/utils";
import dayjs from "dayjs";
import { useRef, useState } from "react";
import { HIcon } from "./HIcon";
import toast from "react-hot-toast";

const retemplate = (params) => `
<section id="services" class="services container">
    <h2>Žiadosť o spoluprácu</h2>
    <p>Dobrý deň, obdržali ste správu so žiadostou o spoluprácu.</p>
  </section>

<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%">
    <tr>
      <td align="center">
        <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="640" style="max-width:100%;text-align:left;">
          <!-- header -->
             <tr>
            <td >
              <hr style="border:none;border-top:1px solid #dddddd;margin:24px 0;">
              <p style="margin-top:0;margin-bottom:16px;"><strong>Meno a priezvisko:</strong> ${
                params.fname
              }</p>
              <p style="margin-top:0;margin-bottom:16px;"><strong>Firma:</strong> ${
                params.company
              }</p>
              <p style="margin-top:0;margin-bottom:16px;"><strong>E‑mail:</strong> <a href="mailto:${
                params.email
              }" style="color:#1a0dab;text-decoration:none;">${
  params.email
}</a></p>
              <p style="margin-top:0;margin-bottom:16px;"><strong>Telefón:</strong> <a href="tel:${
                params.phone
              }" style="color:#1a0dab;text-decoration:none;">${
  params.phone
}</a></p>

              <p style="margin-top:0;margin-bottom:16px;"><strong>Správa:</strong></p>
              <p style="margin-top:0;margin-bottom:16px;">${params.message}</p>

              <hr style="border:none;border-top:1px solid #dddddd;margin:24px 0;">


              <p style="margin-top:0;margin-bottom:0;font-size:14px;color:#555555;">Dátum: ${dayjs(
                new Date()
              ).format("DD. MM. YYYY HH:mm")}</p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>`;

const ContactWorkForm = ({ subtitleOffset }) => {
  const [submited, setSubmited] = useState(false);
  const message = useRef("");
  const fname = useRef("");
  const email = useRef("");
  const company = useRef("");
  const phone = useRef("");
  const agree = useRef(false);

  const handleSend = async (template) => {
    const res = await fetch("/api/send", {
      method: "POST",
      body: JSON.stringify({
        recipients: ["miso.krasnansky@gmail.com"],
        // recipients: ["modernydom.com@gmail.com"],
        subject: "Kontakt spolupraca modernydom",
        template: template,
      }),
    });
    const data = await res.json();
    if (data.status !== 200) {
      setSubmited("x");
      return { status: data.status };
    } else {
      setSubmited(true);
      return { status: data.status };
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const template = retemplate({
      fname: fname.current?.value ?? fname.current,
      email: email.current?.value ?? email.current,
      phone: phone.current?.value ?? phone.current,
      company: company.current?.value ?? company.current,
      message: message.current?.value ?? message.current,
      agree: agree.current?.value ?? agree.current,
    });

    toast.promise(
      handleSend(template).then((a) => {
        console.log(a);
        if (a?.status !== 200) {
          throw new Error("Chyba");
        } else {
          setSubmited(true);
        }
      }),
      {
        loading: "Odosielanie...",
        success: <b>Odoslané!</b>,
        error: <b>Odoslanie zlyhalo.</b>,
      },
      {
        // 🧩 Tu sú štýly:
        style: {
          borderRadius: "10px",
          background: "#333",
          color: "#fff",
          fontSize: "14px",
          padding: "12px 16px",
        },
        iconTheme: {
          success: "#bcff00", // zelená pre success ikonku
          error: "#ef4444",

          secondary: "#fff",
        },
        // Môžeš pridať aj iné:
        duration: 15000,
        position: "top-left",
      }
    );
  };
  return (
    <section className="mil-soft-bg mil-relative">
      <img src="/img/other/bg.svg" className="mil-bg-img" alt="image" />

      <div className="container mil-p-120-90">
        <div className="mil-background-grid mil-softened" />
        <div
          className={cn(
            "absolute inset-0 flex items-center justify-center",
            "transition-opacity duration-300",
            submited ? "opacity-100" : "opacity-0 pointer-events-none"
          )}
        >
          <HIcon
            icon={submited == "x" ? "XMarkIcon" : "CheckIcon"}
            classNames={cn(
              " animate-[bounce_5s_ease-out_infinite]   w-20 h-20",
              submited == "x" ? "text-red-500" : "mil-accent"
            )}
          />
        </div>
        <form
          onSubmit={handleSubmit}
          id="contactForm"
          className={
            subtitleOffset
              ? "mil-mt-suptitle-offset mil-mb-90 cform"
              : "mil-mb-90 cform"
          }
        >
          <div className="row">
            <div className="col-lg-6">
              <div className="mil-input-frame mil-dark-input mil-up mil-mb-30">
                <label className="mil-upper">
                  <span>Meno a priezvisko </span>
                  <span className="mil-required">*</span>
                </label>
                <input
                  type="text"
                  placeholder="Tu napíšte svoje meno a priesvisko"
                  name="name"
                  required="required"
                  ref={fname}
                />
              </div>
            </div>
            <div className="col-lg-6">
              <div className="mil-input-frame mil-dark-input mil-up mil-mb-30">
                <label className="mil-upper">
                  <span>Názov firmy </span>
                  {/* <span className="mil-required">*</span> */}
                </label>
                <input
                  type="text"
                  placeholder="Tu napíšte názov firmy"
                  name="company"
                  ref={company}
                />
              </div>
            </div>
            <div className="col-lg-6">
              <div className="mil-input-frame mil-dark-input mil-up mil-mb-30">
                <label className="mil-upper">
                  <span>Email</span>
                  <span className="mil-required">*</span>
                </label>
                <input
                  type="email"
                  placeholder="Tu napíšte svoj email"
                  name="email"
                  required="required"
                  ref={email}
                />
              </div>
            </div>
            <div className="col-lg-6">
              <div className="mil-input-frame mil-dark-input mil-up mil-mb-30">
                <label className="mil-upper">
                  <span>Telefónne číslo</span>
                  <span className="mil-required">*</span>
                </label>
                <input
                  type="tel"
                  placeholder="Tu napíšte svoje telefónne číslo"
                  name="tel"
                  required="required"
                  ref={phone}
                />
              </div>
            </div>

            <div className="col-lg-12">
              <div className="mil-input-frame mil-dark-input mil-up mil-mb-30">
                <label className="mil-upper">
                  <span>Správa</span>
                  <span className="mil-required">*</span>
                </label>
                <textarea
                  placeholder="Tu napíšte svoju správu"
                  name="message"
                  required="required"
                  ref={message}
                />
              </div>
            </div>
            <div className="col-lg-12">
              <div className="mil-checbox-frame mil-dark-input mil-up mil-mb-30">
                <input
                  className="mil-checkbox"
                  id="checkbox-1"
                  type="checkbox"
                  value="value"
                  namge="agree"
                  required
                  ref={agree}
                />
                <label htmlFor="checkbox-1" className="mil-text-sm">
                  Prijmite obchodné podmienky osobných údajov.
                </label>
              </div>
            </div>
            <div className="col-lg-12">
              <button
                type="submit"
                className="mil-button mil-up"
                disabled={submited}
              >
                Odoslať
              </button>
            </div>
          </div>
          <div
            className="form-status alert-success mil-mb-90"
            id="contactFormStatus"
            style={{ display: "none" }}
          />
        </form>
      </div>
    </section>
  );
};
export default ContactWorkForm;
