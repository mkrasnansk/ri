import { getSession } from "@/app/api/auth/auth";
import SigninPage from "@/components/auth/SigninPage";

const page = async (params) => {
  return (
    <section className="mil-banner flex flex=col justify-center items-center bg-black/55">
      <SigninPage />
    </section>
  );
};
export default page;
