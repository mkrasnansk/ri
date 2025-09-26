import SigninPage from "@/components/auth/SigninPage";

const page = async (params) => {
  return (
    <section className="h-[500px] py-60 flex flex-col justify-center ">
      <SigninPage />
    </section>
  );
};
export default page;
