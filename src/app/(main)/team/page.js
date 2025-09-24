import PageBanner from "@/components/PageBanner";
import RecruitSection from "@/components/sections/Recruit";
import AppData from "../../../../data";
import TeamMasonry from "@/components/TeamMasonry";
import { getTeamMembers } from "@/actions/db/get/getTeamMembers";

const page = async () => {
  const teamMembers = await getTeamMembers();

  return (
    <>
      <PageBanner
        pageTitle={"Tím"}
        breadTitle={"Tím"}
        bgImage={"/img/other/bg.png"}
      />
      <section>
        <div className="container mil-p-120-60">
          <div className="mil-background-grid mil-softened" />

          <div className="mil-center">
            <p className="mil-text-lg mil-up mil-mb-90">
              Za každým úspešným projektom stoja ľudia. Náš tím tvoria
              odborníci, ktorí spájajú skúsenosti, kreativitu a nadšenie pre
              drevostavby. Spoločne prinášame riešenia, ktoré premenia vaše
              predstavy na realitu.
            </p>
          </div>

          {!!teamMembers?.data?.length && (
            <TeamMasonry
              team={teamMembers.data}
              categories={AppData.team.categories}
            />
          )}
        </div>
      </section>
      {/* team end */}

      <RecruitSection />
    </>
  );
};
export default page;
