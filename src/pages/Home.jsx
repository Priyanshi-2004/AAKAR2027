import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Categories from "../components/Categories";
import Events from "../components/Events";
import Schedule from "../components/Schedule";
import Gallery from "../components/Gallery";
import Team from "../components/Team";
import Sponsors from "../components/Sponsors";
import FinalCTA from "../components/FinalCTA";
import Footer from "../components/Footer";

export default function Home({ start }) {
  return (
    <>
      <Navbar />
      <main>
        <Hero start={start} />
        <About />
        <Categories />
        <Events />
        <Schedule />
        <Gallery />
        <Team />
        <Sponsors />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
