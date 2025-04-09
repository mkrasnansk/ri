import { CommingSoon } from "@/components/CommingSoon";
import PageBannerTwo from "@/components/PageBannerTwo";
import BenefitsSection from "@/components/sections/Benefits";
import { ScrollWraper } from "@/components/sections/ScrollWraper";
import FullImageSlider from "@/components/sliders/FullImage";
import { projects } from "@/data/projects/data";
import Link from "next/link";

const Page = async ({ params }) => {
  const { slug } = await params;
  const data = projects.find((item) => item.id === slug);

  //prev next navigation
  let prev = { id: 0, key: 0 };
  let next = { id: 0, key: 0 };
  let first = { id: 0 };
  let last = { id: 0 };

  projects.forEach(function (item, key) {
    if (item.id == data.id) {
      prev.key = key - 1;
      next.key = key + 1;
    }
  });

  projects.forEach(function (item, key) {
    if (key == prev.key) {
      prev.id = item.id;
    }
    if (key == next.key) {
      next.id = item.id;
    }
    if (key == 0) {
      first.id = item.id;
    }
    if (key == projects.length - 1) {
      last.id = item.id;
    }
  });

  if (prev.key == -1) {
    prev.id = last.id;
  }
  if (next.key == projects.length) {
    next.id = first.id;
  }

  return (
    <>
      <PageBannerTwo
        subTitle={data.intro.subtitle}
        title={data.intro.title}
        bgImage={data.intro.bgImage}
      />
      <ScrollWraper>
        <section>
          <div className="container mil-p-120-90">
            <div className="mil-background-grid mil-softened" />

            <div className="row justify-content-between">
              <div className="col-lg-4">
                <div className="mil-mb-60">
                  <span
                    className="mil-suptitle mil-upper mil-up mil-mb-30"
                    dangerouslySetInnerHTML={{
                      __html: data.description.heading.subtitle,
                    }}
                  />
                  <h2
                    className="mil-upper mil-up mil-mb-30"
                    dangerouslySetInnerHTML={{
                      __html: data.description.heading.title,
                    }}
                  />
                </div>
              </div>
              <div className="col-lg-7 mil-mt-suptitle-offset">
                <div
                  className="mil-text mil-up mil-mb-30"
                  dangerouslySetInnerHTML={{
                    __html: data.description.content,
                  }}
                />

                {data.description.avatar != undefined && (
                  <div className="row">
                    <div className="col-lg-4">
                      <div className="mil-item-frame mil-up mil-mb-30">
                        <div className="mil-about-counter mil-center">
                          <div className="mil-avatar mil-mb-30">
                            <img
                              src={data.description.avatar.image}
                              alt={data.description.avatar.name}
                            />
                          </div>
                          <h5 className="mil-upper mil-mb-10">
                            {data.description.avatar.name}
                          </h5>
                          <p className="mil-text-sm mil-dark-soft">
                            {data.description.avatar.role}
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="col-lg-8">
                      <div
                        className="mil-text mil-up mil-mb-30"
                        dangerouslySetInnerHTML={{
                          __html: data.description.avatar.text,
                        }}
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
        <div className="container">
          <div className="mil-divider-lg" />
        </div>
        <section>
          <div className="container mil-p-120-60">
            <div className="mil-background-grid mil-softened" />

            <div className="mil-mb-90">
              <h2 className="mil-upper mil-up">{data.details.title}</h2>
            </div>
            <div className="row mil-mb-30">
              {data.details.items.map((item, key) => (
                <div className="col-lg-3" key={`project-details-item-${key}`}>
                  <h6 className="mil-upper mil-up mil-mb-30">{item.label}</h6>
                  <ul className="mil-list mil-dark mil-up mil-mb-60">
                    <li>{item.value}</li>
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      </ScrollWraper>
      <FullImageSlider items={data.gallery} />
      <ScrollWraper>
        <BenefitsSection />
        <div className="container">
          <div className="mil-divider-lg" />
        </div>
        <section>
          <div className="container mil-p-120-90">
            <div className="row justify-content-between">
              <div className="col-lg-6">
                <h2
                  className="mil-upper mil-up mil-mb-30"
                  dangerouslySetInnerHTML={{ __html: data.resume.title }}
                />
                <div
                  className="mil-text mil-up mil-mb-60"
                  dangerouslySetInnerHTML={{ __html: data.resume.content }}
                />

                {data.resume.signature != undefined && (
                  <div className="row align-items-center mil-up">
                    <div className="col-lg-4 mil-mb-30">
                      <h5 className="mil-upper mil-mb-10">
                        {data.resume.signature.name}
                      </h5>
                      <p>{data.resume.signature.role}</p>
                    </div>
                    <div className="col-lg-6 mil-mb-30">
                      <h2 className="mil-font-2 mil-thin">
                        {data.resume.signature.text}
                      </h2>
                    </div>
                  </div>
                )}
              </div>
              <div className="col-lg-5 mil-mt-suptitle-offset">
                <div
                  className="mil-review-frame mil-mb-30"
                  data-swiper-parallax-x="-200"
                  data-swiper-parallax-opacity="0"
                >
                  <div className="mil-reviev-head mil-up">
                    <div className="mil-left">
                      <div className="mil-quote">
                        <img src="/img/icons/12.svg" alt="icon" />
                      </div>
                    </div>
                  </div>
                  <div className="mil-up">
                    <div className="mil-review-text">
                      <h3
                        className="mil-font-2 mil-mb-30"
                        dangerouslySetInnerHTML={{
                          __html: data.resume.quote.text,
                        }}
                      />
                      <p className="mil-text-sm">{data.resume.quote.author}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <div className="container">
          <div className="mil-divider-lg" />
        </div>
        <section>
          <div className="container mil-p-120-60">
            <div className="row">
              <div className="col-md-6 col-lg-6">
                {prev.id != 0 && (
                  <div className="mil-prev-project mil-mb-60">
                    <h4 className="mil-upper mil-up mil-mb-30">
                      Predchádzajúci projekt
                    </h4>
                    <Link
                      href={`/projects/${prev.id}`}
                      className="mil-link mil-left-link mil-upper mil-up"
                    >
                      Predchádzajúci{" "}
                      <span className="mil-arrow">
                        <img src="/img/icons/1.svg" alt="arrow" />
                      </span>
                    </Link>
                  </div>
                )}
              </div>
              <div className="col-md-6 col-lg-6">
                {next.id != 0 && (
                  <div className="mil-next-project mil-mb-60">
                    <h4 className="mil-upper mil-up mil-mb-30">
                      Ďalší projekt
                    </h4>
                    <Link
                      href={`/projects/${next.id}`}
                      className="mil-link mil-upper mil-up"
                    >
                      Ďalší{" "}
                      <span className="mil-arrow">
                        <img src="/img/icons/1.svg" alt="arrow" />
                      </span>
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </ScrollWraper>
    </>
  );
};
export default Page;
