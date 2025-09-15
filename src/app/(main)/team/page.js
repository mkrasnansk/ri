import PageBanner from "@/components/PageBanner";
import RecruitSection from "@/components/sections/Recruit";
import AppData from "../../../../data";
import TeamMasonry from "@/components/TeamMasonry";

const team = [
  {
    id: "team-00",
    image: "/img/icons/8.svg",
    name: "František Pavlík",
    role: "Majster",
    category_slug: "specialist",
    fullImage: "/img/icons/8.svg",
    description:
      " <p>It is a long established fact that a reader will be distracted by the readable content ...</p> ",
    info: [
      "Location: Dallas, Texas, USA",
      "Experience: 2 Years in the planning industry",
      "Phone: + 1 300 3060 30 30",
    ],
    social: [
      { link: "https://facebook.com/", label: "Facebook" },
      { link: "https://twitter.com/", label: "Twitter" },
      { link: "https://instagram.com/", label: "Instagram" },
      { link: "https://youtube.com/", label: "Youtube" },
    ],
    signature: "F.Pavlík",
  },
  {
    id: "team-01",
    image: "/img/icons/8.svg",
    name: "Ľubomír Horváth",
    role: "Projektový manažér",
    category_slug: "konatelia",
    fullImage: "/img/icons/8.svg",
    description:
      " <p>It is a long established fact that a reader will be distracted by the readable content ...</p> ",
    info: [
      "Location: Dallas, Texas, USA",
      "Experience: 2 Years in the planning industry",
      "Phone: + 1 300 3060 30 30",
    ],
    social: [
      { link: "https://facebook.com/", label: "Facebook" },
      { link: "https://twitter.com/", label: "Twitter" },
      { link: "https://instagram.com/", label: "Instagram" },
      { link: "https://youtube.com/", label: "Youtube" },
    ],
    signature: "Ľ.Horváth",
  },
  {
    id: "team-02",
    image: "/img/icons/8.svg",
    name: "Peter Staněk",
    role: "Projektant",
    category_slug: "projektanti",
    fullImage: "/img/icons/8.svg",
    description:
      " <p>It is a long established fact that a reader will be distracted by the readable content ...</p> ",
    info: [
      "Location: Dallas, Texas, USA",
      "Experience: 2 Years in the planning industry",
      "Phone: + 1 300 3060 30 30",
    ],
    social: [
      { link: "https://facebook.com/", label: "Facebook" },
      { link: "https://twitter.com/", label: "Twitter" },
      { link: "https://instagram.com/", label: "Instagram" },
      { link: "https://youtube.com/", label: "Youtube" },
    ],
    signature: "P.Staněk",
  },
  {
    id: "team-03",
    image: "/img/icons/8.svg",
    name: "Ivan Brna",
    role: "Konateľ (CEO)",
    category_slug: "konatelia",
    fullImage: "/img/icons/8.svg",
    description:
      " <p>It is a long established fact that a reader will be distracted by the readable content ...</p> ",
    info: [
      "Location: Dallas, Texas, USA",
      "Experience: 2 Years in the planning industry",
      "Phone: + 1 300 3060 30 30",
    ],
    social: [
      { link: "https://facebook.com/", label: "Facebook" },
      { link: "https://twitter.com/", label: "Twitter" },
      { link: "https://instagram.com/", label: "Instagram" },
      { link: "https://youtube.com/", label: "Youtube" },
    ],
    signature: "I.Brna",
  },
  {
    id: "team-04",
    image: "/img/icons/8.svg",
    name: "Zuzana Ferenčáková",
    role: "SEO špecialista",
    category_slug: "podpora",
    fullImage: "/img/icons/8.svg",
    description:
      " <p>It is a long established fact that a reader will be distracted by the readable content ...</p> ",
    info: [
      "Location: Dallas, Texas, USA",
      "Experience: 2 Years in the planning industry",
      "Phone: + 1 300 3060 30 30",
    ],
    social: [
      { link: "https://facebook.com/", label: "Facebook" },
      { link: "https://twitter.com/", label: "Twitter" },
      { link: "https://instagram.com/", label: "Instagram" },
      { link: "https://youtube.com/", label: "Youtube" },
    ],
    signature: "Z.Ferenčáková",
  },
  {
    id: "team-05",
    image: "/img/icons/8.svg",
    name: "Mária Sýkorová",
    role: "Projektant",
    category_slug: "projektanti",
    fullImage: "/img/icons/8.svg",
    description:
      " <p>It is a long established fact that a reader will be distracted by the readable content ...</p> ",
    info: [
      "Location: Dallas, Texas, USA",
      "Experience: 2 Years in the planning industry",
      "Phone: + 1 300 3060 30 30",
    ],
    social: [
      { link: "https://facebook.com/", label: "Facebook" },
      { link: "https://twitter.com/", label: "Twitter" },
      { link: "https://instagram.com/", label: "Instagram" },
      { link: "https://youtube.com/", label: "Youtube" },
    ],
    signature: "M.Sýkorová",
  },
  {
    id: "team-06",
    image: "/img/icons/8.svg",
    name: "Radoslav Sloboda",
    role: "Zástupca konateľa (COO)",
    category_slug: "konatelia",
    fullImage: "/img/icons/8.svg",
    description:
      " <p>It is a long established fact that a reader will be distracted by the readable content ...</p> ",
    info: [
      "Location: Dallas, Texas, USA",
      "Experience: 2 Years in the planning industry",
      "Phone: + 1 300 3060 30 30",
    ],
    social: [
      { link: "https://facebook.com/", label: "Facebook" },
      { link: "https://twitter.com/", label: "Twitter" },
      { link: "https://instagram.com/", label: "Instagram" },
      { link: "https://youtube.com/", label: "Youtube" },
    ],
    signature: "R.Sloboda",
  },
  {
    id: "team-07",
    image: "/img/icons/8.svg",
    name: "Zora Anderová",
    role: "Obchodný konzultant",
    category_slug: "marketing",
    fullImage: "/img/icons/8.svg",
    description:
      " <p>It is a long established fact that a reader will be distracted by the readable content ...</p> ",
    info: [
      "Location: Dallas, Texas, USA",
      "Experience: 2 Years in the planning industry",
      "Phone: + 1 300 3060 30 30",
    ],
    social: [
      { link: "https://facebook.com/", label: "Facebook" },
      { link: "https://twitter.com/", label: "Twitter" },
      { link: "https://instagram.com/", label: "Instagram" },
      { link: "https://youtube.com/", label: "Youtube" },
    ],
    signature: "Z.Anderová",
  },
  {
    id: "team-08",
    image: "/img/icons/8.svg",
    name: "Andrea Milová",
    role: "Backend vývojár",
    category_slug: "podpora",
    fullImage: "/img/icons/8.svg",
    description:
      " <p>It is a long established fact that a reader will be distracted by the readable content ...</p> ",
    info: [
      "Location: Dallas, Texas, USA",
      "Experience: 2 Years in the planning industry",
      "Phone: + 1 300 3060 30 30",
    ],
    social: [
      { link: "https://facebook.com/", label: "Facebook" },
      { link: "https://twitter.com/", label: "Twitter" },
      { link: "https://instagram.com/", label: "Instagram" },
      { link: "https://youtube.com/", label: "Youtube" },
    ],
    signature: "A.Milová",
  },
  {
    id: "team-09",
    image: "/img/icons/8.svg",
    name: "Veronika Blažková",
    role: "Frontend vývojár",
    category_slug: "podpora",
    fullImage: "/img/icons/8.svg",
    description:
      " <p>It is a long established fact that a reader will be distracted by the readable content ...</p> ",
    info: [
      "Location: Dallas, Texas, USA",
      "Experience: 2 Years in the planning industry",
      "Phone: + 1 300 3060 30 30",
    ],
    social: [
      { link: "https://facebook.com/", label: "Facebook" },
      { link: "https://twitter.com/", label: "Twitter" },
      { link: "https://instagram.com/", label: "Instagram" },
      { link: "https://youtube.com/", label: "Youtube" },
    ],
    signature: "V.Blažková",
  },
  {
    id: "team-10",
    image: "/img/icons/8.svg",
    name: "Jana Mendelová",
    role: "Fullstack vývojár",
    category_slug: "podpora",
    fullImage: "/img/icons/8.svg",
    description:
      " <p>It is a long established fact that a reader will be distracted by the readable content ...</p> ",
    info: [
      "Location: Dallas, Texas, USA",
      "Experience: 2 Years in the planning industry",
      "Phone: + 1 300 3060 30 30",
    ],
    social: [
      { link: "https://facebook.com/", label: "Facebook" },
      { link: "https://twitter.com/", label: "Twitter" },
      { link: "https://instagram.com/", label: "Instagram" },
      { link: "https://youtube.com/", label: "Youtube" },
    ],
    signature: "J.Mendelová",
  },
  {
    id: "team-11",
    image: "/img/icons/8.svg",
    name: "Marína Smetanová",
    role: "UI/UX dizajnér",
    category_slug: "podpora",
    fullImage: "/img/icons/8.svg",
    description:
      " <p>It is a long established fact that a reader will be distracted by the readable content ...</p> ",
    info: [
      "Location: Dallas, Texas, USA",
      "Experience: 2 Years in the planning industry",
      "Phone: + 1 300 3060 30 30",
    ],
    social: [
      { link: "https://facebook.com/", label: "Facebook" },
      { link: "https://twitter.com/", label: "Twitter" },
      { link: "https://instagram.com/", label: "Instagram" },
      { link: "https://youtube.com/", label: "Youtube" },
    ],
    signature: "M.Smetanová",
  },
  {
    id: "team-12",
    image: "/img/icons/8.svg",
    name: "Diana Burčová",
    role: "Manažér",
    category_slug: "projektanti",
    fullImage: "/img/icons/8.svg",
    description:
      " <p>It is a long established fact that a reader will be distracted by the readable content ...</p> ",
    info: [
      "Location: Dallas, Texas, USA",
      "Experience: 2 Years in the planning industry",
      "Phone: + 1 300 3060 30 30",
    ],
    social: [
      { link: "https://facebook.com/", label: "Facebook" },
      { link: "https://twitter.com/", label: "Twitter" },
      { link: "https://instagram.com/", label: "Instagram" },
      { link: "https://youtube.com/", label: "Youtube" },
    ],
    signature: "D.Burčová",
  },
];

const page = ({ params }) => {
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

          <TeamMasonry team={team} categories={AppData.team.categories} />
        </div>
      </section>
      {/* team end */}

      <RecruitSection />
    </>
  );
};
export default page;
