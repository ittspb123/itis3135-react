import { useEffect } from "react";
import { usePath } from "./router.jsx";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import Introduction from "./pages/Introduction.jsx";
import Contract from "./pages/Contract.jsx";
import About from "./pages/About.jsx";
import NotFound from "./pages/NotFound.jsx";

const SITE_TITLE = "Precious Bikusa's Patient Beaver | ITIS3135";

// Each address and the page it shows. The .html versions match the old
// course site's links, so they work here too.
const ROUTES = {
  "/": Home,
  "/index.html": Home,
  "/introduction": Introduction,
  "/introduction.html": Introduction,
  "/contract": Contract,
  "/contract.html": Contract,
  "/about": About,
  "/about.html": About
};

export default function App() {
  const path = usePath();
  const Page = ROUTES[path] || NotFound;

  // Same title format as the course site: h1 | h2
  useEffect(() => {
    document.title = SITE_TITLE + " | " + Page.title;
    window.scrollTo(0, 0);
  }, [Page]);

  return (
    <>
      <Header />
      <Page />
      <Footer />
    </>
  );
}
