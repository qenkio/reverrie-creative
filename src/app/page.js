import HomePage from "./pages-home/home/home";
import Brand from "./pages-home/hero/brand";
import OurServices from "./pages-home/services/services";
import About from "./pages-home/about/about";
import Project from "./pages-home/project/project";
import Faq from "./pages-home/faq/faq";
import Footer from "./pages-home/footer/footer";

export default function Home() {
  return (
    <main>
      <HomePage />
      <Brand />
      <OurServices />
      <About />
      <Project />
      <Faq />
      <Footer />
    </main>
  );
}
