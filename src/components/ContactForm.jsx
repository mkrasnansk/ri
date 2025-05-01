"use client";

import dayjs from "dayjs";
import { useRef, useState } from "react";

const retemplate = (params) => `
<section id="services" class="services container">
    <h2>Žiadosť o kontakt</h2>
    <p>Dobrý deň, obdržali ste spravu od zákaznika z webu.</p>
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
              <p style="margin-top:0;margin-bottom:16px;"><strong>Rozpočet:</strong> ${
                params.budget
              }</p>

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

const ContactForm = ({ subtitleOffset }) => {
  const [submited, setSubmited] = useState(false);
  const message = useRef("test");
  const fname = useRef("test");
  const email = useRef("miso.krasnansky@gmail.com");
  const budget = useRef("55");
  const phone = useRef("5689");
  const agree = useRef(false);

  const handleSend = async (template) => {
    const res = await fetch("/api/send", {
      method: "POST",
      body: JSON.stringify({
        recipients: "miso.krasnansky@gmail.com",
        subject: "Test contact ridomy email",
        template: template,
      }),
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const template = retemplate({
      fname: fname.current?.value ?? fname.current,
      email: email.current?.value ?? email.current,
      phone: phone.current?.value ?? phone.current,
      budget: budget.current?.value ?? budget.current,
      message: message.current?.value ?? message.current,
      agree: agree.current?.value ?? agree.current,
    });
    console.log(e.target);
    handleSend(template);

    // addCommentBlog({
    //   blogId: blog,
    //   message: message.current.value,
    //   fullname: fullname.current.value,
    //   email: email.current.value,
    // }).then((e) => {
    //   if (!!e?.info) {
    //     setSubmited("x");
    //   } else {
    //     setSubmited(true);
    //   }
    // });
  };
  return (
    <section className="mil-soft-bg mil-relative">
      <img src="/img/other/bg.svg" className="mil-bg-img" alt="image" />

      <div className="container mil-p-120-90">
        <div className="mil-background-grid mil-softened" />
        {!!submited ? (
          <div className="flex items-center justify-center h-[356px]">
            <HIcon
              icon={submited == "x" ? "XMarkIcon" : "CheckIcon"}
              classNames={cn(
                " animate-[bounce_5s_ease-out_infinite]   w-20 h-20",
                submited == "x" ? "text-red-500" : "mil-accent"
              )}
            />
          </div>
        ) : (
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
                    <span>Meno a priezvisko</span>
                    <span className="mil-required">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Tu napíšte svoje meno a priesvisko"
                    name="name"
                    required="required"
                    ref={fname}
                    defaultValue={fname.current}
                  />
                </div>
              </div>
              <div className="col-lg-6">
                <div className="mil-input-frame mil-dark-input mil-up mil-mb-30">
                  <label className="mil-upper">
                    <span>Email</span>
                  </label>
                  <input
                    type="email"
                    placeholder="Tu napíšte svoj email"
                    name="email"
                    ref={email}
                    defaultValue={email.current}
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
                    defaultValue={phone.current}
                  />
                </div>
              </div>
              <div className="col-lg-6">
                <div className="mil-input-frame mil-dark-input mil-up mil-mb-30">
                  <label className="mil-upper"></label>
                  <input
                    type="text"
                    placeholder="Tu napíšte svoj budget"
                    name="budget"
                    ref={budget}
                    defaultValue={budget.current}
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
                    defaultValue={message.current}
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
                <button type="submit" className="mil-button mil-up">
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
        )}
      </div>
    </section>
  );
};
export default ContactForm;
