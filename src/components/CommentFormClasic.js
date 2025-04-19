"use client";
import { addCommentBlog } from "@/app/actions/db/insert/commentBlog";
import React, { useRef, useState } from "react";
import { HIcon } from "./HIcon";
import { cn } from "@/libs/utils";

export const CommentFormClasic = ({ blog }) => {
  const [submited, setSubmited] = useState(false);
  const message = useRef("");
  const fullname = useRef("");
  const email = useRef("");

  const handleSubmit = (e) => {
    e.preventDefault();
    addCommentBlog({
      blogId: blog,
      message: message.current.value,
      fullname: fullname.current.value,
      email: email.current.value,
    }).then((e) => {
      console.log(e);
      if (!!e?.info) {
        setSubmited("x");
      } else {
        setSubmited(true);
      }
    });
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
          <form onSubmit={handleSubmit}>
            <div className="flex justify-between items-end" id="aaaa">
              <div className="col-lg-6">
                <div className="mil-mb-60">
                  <h3 className="mil-upper mil-up mil-mb-30">Komentár?</h3>

                  <div className="mil-input-frame mil-dark-input mil-up mil-mb-30">
                    <label className="mil-upper">
                      <span>Napíšte komentár</span>
                      <span className="mil-required">*</span>
                    </label>
                    <textarea
                      required
                      ref={message}
                      cols="30"
                      rows="10"
                    ></textarea>
                  </div>
                </div>
              </div>
              <div className="col-lg-6">
                <div className="row align-items-end mil-mt-suptitle-offset">
                  <div className="col-lg-6">
                    <div className="mil-input-frame mil-dark-input mil-up mil-mb-30">
                      <label className="mil-upper">
                        <span>Meno</span>
                        <span className="mil-required">*</span>
                      </label>
                      <input
                        required
                        ref={fullname}
                        type="text"
                        placeholder=""
                      />
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="mil-input-frame mil-dark-input mil-up mil-mb-30">
                      <label className="mil-upper">
                        <span>E-mailová adresa </span>
                        <span className="mil-required">*</span>
                      </label>
                      <input
                        required
                        ref={email}
                        type="email"
                        placeholder="email@gmail.com"
                      />
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="mil-input-frame mil-dark-input mil-up mil-mb-30">
                      {/* <label className="mil-upper">
                      <span>Website</span>
                      <span className="mil-required">*</span>
                    </label>
                    <input type="text" placeholder="" /> */}
                    </div>
                  </div>
                  <div className="col-lg-6   ">
                    <div className="mil-up mil-mb-60 ">
                      <button type="submit" className="mil-button mil-fw">
                        Odoslať komentár
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </form>
        )}
      </div>
    </section>
  );
};
