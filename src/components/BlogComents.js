"use client";
import dayjs from "dayjs";
import React, { useEffect, useState } from "react";
import { HIcon } from "./HIcon";

export const BlogComents = ({ blog, com }) => {
  const [comments, setComments] = useState([]);

  useEffect(() => {
    setComments(!!com?.data ? com.data : []);
  }, [com]);

  return (
    <section>
      <div className="container mil-p-120-90">
        <div className="mil-background-grid mil-softened" />

        <div className="row">
          <div className="col-lg-7">
            <h3 className="mil-upper mil-mb-60">
              Komentáre - <span className="mil-marker ">{blog.title}</span>
            </h3>
            {!comments.length && (
              <div className="mil-comment">Buďte prvý, kto pridá komentár! </div>
            )}

            <ul className="mil-comments">
              {comments.map((comment, index) => {
                return (
                  <li key={index} className="mil-up">
                    <div className="mil-comment">
                      <div className="mil-comment-head">
                        <div className="mil-user-info gap-4">
                          {/* <img
                            src="/img/faces/1.jpg"
                            alt="portrait"
                            className="mil-user-avatar"
                          /> */}
                          <div className="flex items-center justify-center rounded-full h-20 w-20 bg-neutral-300">
                            <HIcon icon="UserIcon" classNames="h-10 w-10 " />
                          </div>
                          <div>
                            <h6 className="mil-upper mil-mb-5">
                              {comment.name}
                            </h6>
                            <span className="mil-text-sm mil-dark-soft">
                              {dayjs(comment.created_at).format(
                                "DD. MM. YYYY HH:mm"
                              )}
                            </span>
                          </div>
                        </div>
                      </div>
                      <p>{comment.message}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
