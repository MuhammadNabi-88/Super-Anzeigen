import ConfigBanner from "../common/ConfigBanner";
import Header from "./Header";
import Footer from "./Footer";
import MobileNav from "./MobileNav";

export default function Layout({ children }) {
  return (
    <>
      <a href="#main" className="skip-link">
        Zum Inhalt springen
      </a>
      <ConfigBanner />
      <Header />
      <main id="main">{children}</main>
      <Footer />
      <MobileNav />
    </>
  );
}
