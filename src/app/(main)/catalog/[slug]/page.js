import PageBanner from "@/components/PageBanner";
import { ScrollWraper } from "@/components/sections/ScrollWraper";
import FullImageSlider from "@/components/sliders/FullImage";
import { services } from "@/data/services/data";
import React from "react";
const Page = async ({ params }) => {
  const { slug } = await params;
  const data = services.find((item) => item.id === slug);

  console.log(data.gallery);
  return (
    <>
      <PageBanner
        pageTitle={data.title}
        breadTitle={data.title}
        bgImage={"/img/other/bg.png"}
        images={data.gallery}
        position="bottom"
      />

      {/* service */}
      <ScrollWraper>
        <section>
          <div className="container mil-p-120-60">
            <div className="mil-background-grid mil-softened"></div>
            <div className="row justify-content-between">
              <div className="col-lg-7">
                {data.description != undefined && (
                  <>
                    {data.description.map((item, key) => (
                      <React.Fragment key={`service-description-${key}`}>
                        {item.layout == 1 && (
                          <>
                            <h2 className="mil-upper mil-up mil-mb-60">
                              {item.title}
                            </h2>
                            <div
                              className="mil-text mil-up mil-mb-60"
                              dangerouslySetInnerHTML={{ __html: item.content }}
                            />
                          </>
                        )}
                        {item.layout == 2 && (
                          <>
                            <h2 className="mil-upper mil-up mil-mb-60">
                              {item.title}
                            </h2>
                            <div className="row justify-content-between">
                              <div className="col-lg-6">
                                <div
                                  className="mil-text mil-up mil-mb-30"
                                  dangerouslySetInnerHTML={{
                                    __html: item.content,
                                  }}
                                />
                              </div>
                              <div className="col-lg-5">
                                <ul className="mil-icon-list mil-mb-60">
                                  {item.list.map((list_item, list_key) => (
                                    <li
                                      className="mil-up"
                                      key={`service-description-${key}-list-${list_key}`}
                                    >
                                      <img src="/img/icons/11.svg" alt="icon" />
                                      {list_item}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                          </>
                        )}
                        {item.divider == true && (
                          <div className="mil-divider-lg mil-up mil-mb-60" />
                        )}
                      </React.Fragment>
                    ))}
                  </>
                )}
              </div>
              <div className="col-lg-5">
                <div className="mil-sidebar-frame mil-mb-60">
                  {data.sidebar.title != undefined && (
                    <h2 className="mil-upper mil-up mil-mb-60">
                      {data.sidebar.title}
                    </h2>
                  )}

                  {data.sidebar.items.map((item, key) => (
                    <React.Fragment key={`service-sidebar-${key}`}>
                      {item.layout == "list" && (
                        <>
                          <h6 className="mil-upper mil-up mil-mb-30">
                            {item.title}
                          </h6>
                          <ul className="mil-list mil-dark mil-up mil-mb-30">
                            {item.content.map((list_item, list_key) => (
                              <li
                                key={`service-sidebar-${key}-values-${list_key}`}
                              >
                                {list_item}
                              </li>
                            ))}
                          </ul>
                        </>
                      )}
                      {item.layout == "values" && (
                        <>
                          <div className="row">
                            {item.content.map((list_item, list_key) => (
                              <div
                                className="col-6"
                                key={`service-sidebar-${key}-values-${list_key}`}
                              >
                                <div className="mil-counter-frame mil-up mil-mb-30">
                                  <h5 className="mil-mb-5">
                                    <span
                                      className="mil-counter"
                                      data-number={list_item.value}
                                    >
                                      0
                                    </span>
                                    {list_item.afterValue}
                                  </h5>
                                  <p
                                    className="mil-dark"
                                    dangerouslySetInnerHTML={{
                                      __html: list_item.label,
                                    }}
                                  />
                                </div>
                              </div>
                            ))}
                          </div>
                        </>
                      )}
                      {key + 1 < data.sidebar.items.length && (
                        <div className="mil-divider-lg mil-up mil-mb-30" />
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </ScrollWraper>
      <FullImageSlider items={data.gallery} />
    </>
  );
};
export default Page;
