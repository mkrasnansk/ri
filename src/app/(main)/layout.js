import Header from "./../../components/layout/Header";
import Footer from "./../../components/layout/Footer";

export default function HomeLayout({ children }) {
  return (
    <div>
      <Header layout={"default"} />
      <div id="content">
        {children}
        <Footer layout={"default"} />
      </div>
    </div>
  );
}
