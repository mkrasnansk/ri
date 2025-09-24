import { DotToAdmin } from "@/components/DotToAdmin";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { ModalWraper } from "@/components/layout/Modal";
import { MessageForm } from "@/components/MessageForm";
import { ReduxProvider } from "@/components/providers/reduxProvider";
import { getSession } from "../api/auth/auth";

export default async function HomeLayout({ children }) {
  const session = await getSession();

  return (
    <div>
      <Header layout={"default"} />
      <div id="content" className="relative">
        <ReduxProvider session={session}>
          <ModalWraper>{children}</ModalWraper>
        </ReduxProvider>
        <div className="fixed z-[9999] right-8 top-32">
          {!!session ? <MessageForm /> : <DotToAdmin cb={null} />}
        </div>
      </div>
      <Footer layout={"default"} />
    </div>
  );
}
