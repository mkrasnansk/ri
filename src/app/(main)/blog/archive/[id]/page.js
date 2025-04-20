import PageBanner from "@/components/PageBanner";
import PaginatedBlogPosts from "@/components/PaginatedBlog";
import Sidebar from "@/components/Sidebar";
import { blogPosts } from "@/data/posts/posts";
import { generateArchive } from "@/libs/utils";

const Page = async ({ params }) => {
  const { id } = await params;

  console.log(blogPosts);
  const archive = generateArchive(blogPosts).find((e) => e.id === id);
  console.log(archive);

  const filteredPosts = blogPosts.filter((e) => e.date === archive.date);

  return (
    <>
      <PageBanner
        pageTitle={"Archýv: " + archive.month + " " + archive.year}
        breadTitle={id}
        bgImage={"/img/photo/12.jpg"}
      />
      <section>
        <div className="container mil-p-120-60">
          <div className="mil-background-grid mil-softened"></div>
          <div className="row justify-content-between">
            <div className="col-lg-7">
              <PaginatedBlogPosts items={filteredPosts} />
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
