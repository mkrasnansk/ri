import Header from "./../../components/layout/Header";
import Footer from "./../../components/layout/Footer";
import { MessageForm } from "@/components/MessageForm";

export default function HomeLayout({ children }) {
  return (
    <div>
      <Header layout={"default"} />
      <div id="content" className="relative">
        <div className="fixed z-50 right-8 top-32">
          <MessageForm />
        </div>
        {children}
      </div>
      <Footer layout={"default"} />
    </div>
  );
}
