import Header from "./../../components/layout/Header";
import Footer from "./../../components/layout/Footer";
import { MessageForm } from "@/components/MessageForm";

export default function HomeLayout({ children }) {
  return (
    <div>
      <Header layout={"default"} />
      <div id="content" className="relative">
        {children}
        <div className="fixed z-[9999] right-8 top-32">
          <MessageForm />
        </div>
      </div>
      <Footer layout={"default"} />
    </div>
  );
}
