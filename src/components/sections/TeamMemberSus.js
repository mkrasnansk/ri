import { teamData } from "@/data/team/team";
import { Suspense } from "react";
import { CommingSoon } from "../CommingSoon";

export const TeamMemberSus = async ({ id }) => {
  const filteredMember = teamData.find((item) => item.id === id);

  if (!filteredMember) {
    return <CommingSoon />;
  }

  return (
    <Suspense fallback={"Loading ..."}>
      <section className="mil-soft-bg mil-team-member-wrapper">
        <div className="container mil-p-0-120">
          <div className="mil-team-member-frame">
            <div className="mil-left-side">
              <div className="mil-member-portrait">
                <img src="/img/other/bg.png" alt="bg" />
              </div>
            </div>
            <div className="mil-right-side">
              <div className="mil-p-30-30">
                <span className="mil-suptitle mil-upper mil-up mil-mb-30">
                  {filteredMember.role}
                </span>
                <h3 className="mil-upper mil-up mil-mb-30">
                  {filteredMember.name}
                </h3>

                <ul className="mil-list mil-dark mil-up mil-mb-30">
                  {filteredMember?.info?.map((item, key) => (
                    <li key={`team-membre-info-item-${key}`}>{item}</li>
                  ))}
                </ul>

                <ul className="mil-hori-list mil-dark mil-up mil-mb-30">
                  {filteredMember?.social?.map((item, key) => (
                    <li key={`team-social-item-${key}`}>
                      <a href={item.link} target="_blank">
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
                <div className="mil-divider-lg mil-up mil-mb-30" />
                <div className="mil-up mil-text mil-text-sm mil-mb-30">
                  {filteredMember?.description}
                </div>
                <h2 className="mil-font-2 mil-thin mil-up">
                  {filteredMember.signature}
                </h2>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Suspense>
  );
};
