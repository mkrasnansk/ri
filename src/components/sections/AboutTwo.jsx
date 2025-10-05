import Link from "next/link";

const Data = {
  title: "projektový manažér",
  subtitle:
    "špecialista pre návrh a výstavbu drevo<span class='lowercase'>domov</span>",
  description:
    "'Dizajn nie je len o tom ako veci vyzerajú. Dizajn je o tom ako veci fungujú.' Steve Jobs",
  button: {
    link: "/team/roman-illas",
    label: "čítaj viac",
  },
  image: {
    url: "/img/covers/1920_1280_light.png",
    alt: "image",
  },
  avatar: {
    image: "/img/icons/8.svg",
    name: "Roman ILLÁŠ",
    subname: "Projektový manažér",
  },
  items: [
    {
      value: "15",
      valueAfter: "+",
      label: "Rokov <br/>skúseností",
    },
    {
      value: "300",
      valueAfter: "+",
      label: "Realizovaných <br/> projektov",
    },
  ],
};

const AboutTwoSection = () => {
  return (
    <>
      {/* about two */}
      <section>
        <div className="container mil-p-120-30">
          <div className="mil-background-grid mil-softened" />

          <div className="row justify-content-between align-items-center flex-sm-row-reverse">
            <div className="col-lg-5">
              <div className="flex flex-col gap-4">
                <span
                  className="mil-suptitle mil-upper mil-up mil-mb-30"
                  dangerouslySetInnerHTML={{ __html: Data.subtitle }}
                />
                <div className="mil-up">
                  <div className="lg:mb-[30px]">
                    <h2
                      className="mil-upper   "
                      dangerouslySetInnerHTML={{ __html: Data.title }}
                    />
                  </div>
                  <div className="lg:hidden mb-[30px] uppercase font-semibold text-black">
                    {Data.avatar.name}
                  </div>
                </div>
                <p
                  className="mil-up mil-mb-30"
                  dangerouslySetInnerHTML={{ __html: Data.description }}
                />

                <div className="flex flex-col sm:flex-row gap-4 ">
                  <Link
                    href={Data.button.link}
                    className="mil-link mil-upper mil-up mil-mb-30 sm:w-1/2"
                  >
                    {Data.button.label}
                    <span className="mil-arrow">
                      <img src="img/icons/1.svg" alt="arrow" />
                    </span>
                  </Link>
                  <Link
                    href={"/projects"}
                    className="mil-link mil-upper mil-up mil-mb-30"
                  >
                    {"Pozriet projekty"}
                    <span className="mil-arrow">
                      <img src="/img/icons/1.svg" alt="arrow" />
                    </span>
                  </Link>
                </div>

                <div className="row">
                  {Data.items.map((item, key) => (
                    <div className="col-6" key={`about-two-item-${key}`}>
                      <div className="mil-counter-frame mil-up">
                        <h4 className="mil-mb-5">
                          <span
                            className="mil-counter"
                            data-number={item.value}
                          >
                            0
                          </span>
                          {item.valueAfter}
                        </h4>
                        <p
                          className="mil-dark"
                          dangerouslySetInnerHTML={{ __html: item.label }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="mil-illustration mil-up mil-mb-90">
                <div className="mil-image-frame bg-neutral-300">
                  <img
                    src={Data.image.url}
                    alt={Data.image.alt}
                    className="mil-scale"
                    data-value-1="1"
                    data-value-2="1.3"
                  />
                </div>
                <div className="mil-about-counter mil-center">
                  <div className="mil-avatar mil-mb-30">
                    <img
                      src={Data.avatar.image}
                      alt={Data.avatar.name ?? "avatar"}
                    />
                  </div>
                  <h5 className="mil-upper mil-mb-10">{Data.avatar.name}</h5>
                  <p className="mil-text-sm mil-dark-soft">
                    {Data.avatar.subname}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* about two end */}
    </>
  );
};

export default AboutTwoSection;
