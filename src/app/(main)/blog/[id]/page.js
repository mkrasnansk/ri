import { getBlogComments } from "@/actions/db/get/getBlogComments";
import { BlogComents } from "@/components/BlogComents";
import { CommentFormClasic } from "@/components/CommentFormClasic";
import PageBannerTwo from "@/components/PageBannerTwo";
import Sidebar from "@/components/Sidebar";
import { blogPosts } from "@/data/posts/posts";
import Date from "@/libs/date";
import Image from "next/image";

async function PostsDetail({ params }) {
  const { id } = await params;
  const comments = await getBlogComments({ blogId: id });
  //  await fetch(`/api/comments/blog`, {
  //   method: "POST",
  //   headers: {
  //     "Content-Type": "application/json",
  //   },
  //   body: JSON.stringify({ blogId: id }),
  //   next: { tags: ["commentBlog"] },
  // });

  const postData = blogPosts.find((e) => e.id == id);

  const authorData = {
    id: "roman-illas",
    contentHtml: "",
    title: "Roman Illáš",
    avatar: "/img/faces/3.jpg",
  };
  return (
    <>
      <PageBannerTwo
        title={postData.introTitle}
        subTitle={postData.categories[0]}
        bgImage={"/img/other/bg.png"}
      />

      {/* blog */}
      <section>
        <div className="container mil-p-120-60">
          <div className="mil-background-grid mil-softened" />

          <div className="row justify-content-between">
            <div className="col-lg-7">
              <div className="mil-publication">
                <ul className="mil-post-top mil-list mil-dark mil-mb-30">
                  <li className="mil-text-sm mil-up mil-mb-10">
                    <Image
                      src={authorData.avatar}
                      alt={postData.author}
                      className="mil-pub-author"
                      width={40}
                      height={40}
                    />{" "}
                    {postData.author}
                  </li>
                  <li className="mil-text-sm mil-up mil-mb-10">
                    <span className="mil-additional-text mil-text-sm mil-upper">
                      <Date dateString={postData.date} />
                    </span>
                  </li>
                </ul>

                <div
                  className="mil-text mil-up mil-mb-40"
                  dangerouslySetInnerHTML={{ __html: postData.contentHtml }}
                />

                <div className="mil-divider-lg mil-mb-40"></div>

                <div className="row">
                  <div className="col-lg-6">
                    <div className="row">
                      <div className="col-lg-4">
                        <h6 className="mil-upper mil-up mil-mb-30">
                          Zdieľajte:
                        </h6>
                      </div>
                      <div className="col-lg-8">
                        <ul className="mil-list mil-dark mil-up mil-mb-30">
                          <li className="mil-text-sm">
                            <a href="#.">Facebook</a>
                          </li>
                          <li className="mil-text-sm">
                            <a href="#.">Instagram</a>
                          </li>
                          <li className="mil-text-sm">
                            <a href="#.">Linkedin</a>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-5">
              <Sidebar />
            </div>
          </div>
        </div>
      </section>
      {/* blog end */}

      {/* reply form */}
      <CommentFormClasic blog={id} />
      {/* reply form end */}

      {/* comments */}
      <BlogComents blog={postData} com={comments} />
      {/* comments end */}
    </>
  );
}
export default PostsDetail;
