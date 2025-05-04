import { CommingSoon } from "@/components/CommingSoon";
import { TeamMemberSus } from "@/components/sections/TeamMemberSus";

const Page = async ({ params }) => {
  const { id } = await params;

  return (
    <>
      <TeamMemberSus id={id} />
    </>
  );
};
export default Page;
