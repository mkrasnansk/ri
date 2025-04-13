import PageBanner from "@/components/PageBanner";
import PaginatedBlogPosts from "@/components/PaginatedBlog";
import PopularPostsSection from "@/components/sections/PopularPosts";
import Sidebar from "@/components/Sidebar";
import { blogPosts } from "@/data/posts/posts";
import Link from "next/link";

const populars = [
  {
    id: "drevodom-vs-murovany-dom",
    title: "DREVOstavba vs. murovaný dom",
    date: "2022-01-02",
    image: "/img/covers/2.jpg",
    categories: ["Architecture"],
    tags: ["Branding", "Construction", "Development", "UI"],
    author: "Peter Stanbridge",
    short:
      "Už od začiatku 21. storočia sa do popredia dostáva výstavba ekologických rodinných domov. Do kategórie ekologických stavieb patria hlavne DREVOstavby.",
    introTitle:
      '<span class="mil-accent">DREVO</span> stavba vs. murovaný dom',
  },
];
export const postsData = {
  posts: [
    {
      id: "explore-new-design-in-ridomy",
      title: "Preskúmajte nový dizajn v ridomy",
      date: "2022-04-02",
      image: "/img/covers/1.jpg",
      categories: [Array],
      tags: [Array],
      author: "Nguta Ithya",
      short:
        "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Eius sequi commodi dignissimos.",
      introTitle:
        'Explore new <span class="mil-accent">design</span><br> in ridomy',
    },
    {
      id: "design-a-perfect-home",
      title: "Navrhnite si dokonalý domov",
      date: "2022-04-02",
      image: "/img/covers/3.jpg",
      categories: [Array],
      tags: [Array],
      author: "Charlie Williams",
      short:
        "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Eius sequi commodi dignissimos.",
      introTitle: 'Design a <span class="mil-accent">perfect</span> home',
    },
    {
      id: "tips-for-planning-a-project",
      title: "Tips for Planning a Project",
      date: "2022-03-02",
      image: "/img/covers/2.jpg",
      categories: [Array],
      tags: [Array],
      author: "Charlie Williams",
      short:
        "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Eius sequi commodi dignissimos.",
      introTitle:
        'Play to Your Strengths and<br> <span class="mil-thin">Supercharge</span> Your <span class="mil-thin">Business</span>',
    },
    {
      id: "new-construction-and-interior-design-idea",
      title: "New Construction and interior design idea",
      date: "2022-03-02",
      image: "/img/covers/7.jpg",
      categories: [Array],
      tags: [Array],
      author: "Tamzyn French",
      short:
        "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Eius sequi commodi dignissimos.",
      introTitle:
        'New Construction and <span class="mil-accent">interior</span> design idea',
    },
    {
      id: "modern-architectural-design",
      title: "Modern Architectural Design",
      date: "2022-02-02",
      image: "/img/covers/8.jpg",
      categories: [Array],
      tags: [Array],
      author: "Charlie Williams",
      short:
        "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Eius sequi commodi dignissimos.",
      introTitle:
        'Modern <span class="mil-accent">Architectural</span><br>Design',
    },
    {
      id: "design-with-community-in-mind",
      title: "Design with community in mind",
      date: "2022-02-02",
      image: "/img/covers/1.jpg",
      categories: [Array],
      tags: [Array],
      author: "Peter Stanbridge",
      short:
        "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Eius sequi commodi dignissimos.",
      introTitle:
        'Design with <span class="mil-accent">community</span> in mind',
    },
  ],
  totalPosts: 8,
  currentPage: 1,
};
const categories = [
  { id: "homes", title: "DREVO domy" },
  { id: "technology", title: "Technologie" },
  { id: "design", title: "Dizajn" },
  { id: "architecture", title: "Architektúra" },
];

const Page = async ({ params }) => {
  return (
    <>
      {/* https://www.ridomy.sk/2021/04/23/drevostavba-vs-murovany-dom/#more-3941 */}
      {/* <CommingSoon />; */}
      <PageBanner
        pageTitle={"Blog"}
        breadTitle={<div className="uppercase gap-1">Blog</div>}
        bgImage={"/img/other/bg.png"}
      />
      <section>
        <div className="container mil-p-120-60">
          <div className="mil-background-grid mil-softened"></div>
          <div className="row justify-content-between">
            <div className="col-lg-7">
              <PopularPostsSection posts={populars} />

              {/* filter */}
              <div className="mil-filter mil-up mil-mb-90">
                <div className="mil-filter-links">
                  <Link href="/blog" className="mil-current">
                    All
                  </Link>
                  {categories.map((item, key) => (
                    <Link
                      key={`categories-item-${key}`}
                      href={`/blog/category/${item.id}`}
                    >
                      {item.title}
                    </Link>
                  ))}
                </div>
              </div>
              {/* filter end */}

              <PaginatedBlogPosts items={blogPosts} />
            </div>
            <div className="col-lg-5">
              <Sidebar />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
export default Page;
