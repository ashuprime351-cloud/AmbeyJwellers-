import About from "./components/About";
import BridalFeature from "./components/BridalFeature";
import Collections, { Marquee } from "./components/Collections";
import Contact from "./components/Contact";
import Footer, { QuickActions } from "./components/Footer";
import Gallery from "./components/Gallery";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Reviews from "./components/Reviews";
import WhyUs from "./components/WhyUs";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Collections />
        <BridalFeature />
        <Gallery />
        <About />
        <WhyUs />
        <Reviews />
        <Contact />
      </main>
      <Footer />
      <QuickActions />
    </>
  );
}
