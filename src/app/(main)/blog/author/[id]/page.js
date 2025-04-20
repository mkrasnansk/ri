import PageBanner from "@/components/PageBanner";
import { authors } from "@/data/posts/authors/data";

const Page = async ({ params }) => {
  const { id } = await params;

  const authorData = authors.find((e) => e.id === id);

  return (
    <>
      <PageBanner
        pageTitle={"Author: " + authorData.title}
        breadTitle={authorData.title}
        bgImage={"/img/photo/12.jpg"}
      />
    </>
  );
};
export default Page;
