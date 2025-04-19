import Link from "next/link";

import {
  categories,
  categoriesTitles,
} from "@/data/posts/categories/categories";
import { blogPosts } from "@/data/posts/posts";
import Sidebar from "@/components/Sidebar";
import PageBanner from "@/components/PageBanner";
import PaginatedBlogPosts from "@/components/PaginatedBlog";
import PageBannerTwo from "@/components/PageBannerTwo";

async function Page({ params }) {
  const { id } = await params;
  const categoryData = categoriesTitles.find((e) => e.id == id);

  return (
    <>
      <PageBannerTwo
        title={"Kategoria: " + categoryData.title}
        subTitle='Blog'
        bgImage={"/img/other/bg.png"}
      />

      {/* blog */}
      <section>
        <div className="container mil-p-120-60">
          <div className="mil-background-grid mil-softened"></div>
          <div className="row justify-content-between">
            <div className="col-lg-7">
              {/* filter */}
              <div className="mil-filter mil-up mil-mb-90">
                <div className="mil-filter-links">
                  <Link href="/blog">All</Link>
                  {categories.map((item, key) => (
                    <Link
                      key={`categories-item-${key}`}
                      href={`/blog/category/${item.id}`}
                      className={item.id == params.id ? "mil-current" : ""}
                      dangerouslySetInnerHTML={{ __html: item.title }}
                    ></Link>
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
      {/* blog end */}
    </>
  );
}
export default Page;
