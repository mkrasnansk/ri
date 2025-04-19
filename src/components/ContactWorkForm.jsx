"use client";

import { useRef, useState } from "react";

const ContactWorkForm = ({ subtitleOffset }) => {
  const [submited, setSubmited] = useState(false);
  const message = useRef("");
  const fname = useRef("");
  const email = useRef("");
  const budget = useRef("");
  const phone = useRef("");
  const agree = useRef(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(e);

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
                    <span className="mil-required">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Tu napíšte názov firmy"
                    name="name"
                    required="required"
                    ref={fname}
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
export default ContactWorkForm;
