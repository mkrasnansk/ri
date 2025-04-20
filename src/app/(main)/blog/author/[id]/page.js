import PageBanner from "@/components/PageBanner";
import PaginatedBlogPosts from "@/components/PaginatedBlog";
import Sidebar from "@/components/Sidebar";
import { authors } from "@/data/posts/authors/data";
import { categories } from "@/data/posts/categories/categories";
import { blogPosts } from "@/data/posts/posts";
import Link from "next/link";

const Page = async ({ params }) => {
  const { id } = await params;

  const authorData = authors.find((e) => e.id === id);
  console.log(blogPosts);

  const sortPosts = blogPosts.sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  );
  const filteredPosts = sortPosts.filter((e) => e.author === authorData.title);

  return (
    <>
      <PageBanner
        pageTitle={"Autor: " + authorData.title}
        breadTitle={authorData.title}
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
