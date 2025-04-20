import PageBanner from "@/components/PageBanner";
import PopularPostsSection from "@/components/sections/PopularPosts";
import { blogPosts } from "@/data/posts/posts";

const Page = async ({ params }) => {
  return (
    <>
      {/* https://www.ridomy.sk/2021/04/23/drevostavba-vs-murovany-dom/#more-3941 */}
      {/* <CommingSoon />; */}
      <PageBanner
        pageTitle={"Novinky"}
        breadTitle={<div className="uppercase gap-1">Novinky</div>}
        bgImage={"/img/other/bg.png"}
      />
      <section>
        <div className="container mil-p-120-60">
          <div className="mil-background-grid mil-softened"></div>
          <div className="flex justify-center">
            <div className="col-lg-6 ">
              <PopularPostsSection posts={blogPosts} />
            </div>
            {/* <div className="col-lg-6">
              <PaginatedBlogPosts items={blogPosts} />
            </div> */}
          </div>
        </div>
      </section>
    </>
  );
};
export default Page;
