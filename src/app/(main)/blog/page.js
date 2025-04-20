import PageBanner from "@/components/PageBanner";
import PaginatedBlogPosts from "@/components/PaginatedBlog";
import PopularPostsSection from "@/components/sections/PopularPosts";
import Sidebar from "@/components/Sidebar";
import { categories } from "@/data/posts/categories/categories";
import { blogPosts } from "@/data/posts/posts";
import Link from "next/link";

const populars = [
  {
    id: "drevodom-vs-murovany-dom",
    title: "DREVOstavba vs. murovaný dom",
    date: "2025-01-02",
    image: "/img/projects/ri-STYLE2/7.jpg",
    categories: ["Architecture"],
    tags: ["Branding", "Construction", "Development", "UI"],
    author: "Peter Stanbridge",
    short:
      "Už od začiatku 21. storočia sa do popredia dostáva výstavba ekologických rodinných domov. Do kategórie ekologických stavieb patria hlavne DREVOstavby.",
    introTitle:
      '<span class="mil-accent">DREVO</span> stavba vs. murovaný dom',
  },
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
                      dangerouslySetInnerHTML={{ __html: item.title }}
                    >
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
