import Navigation from "../components/Navigation";
import Hero from "../components/Hero";
import FeaturedProjects from "../components/FeaturedProjects";
import AboutMe from "../components/AboutMe";
import Collaborate from "../components/Collaborate";
import Footer from "../components/Footer";

export default function Portfolio() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Navigation />
      <Hero />
      <FeaturedProjects />
      <AboutMe />
      <Collaborate />
      <Footer />
    </main>
  );
}
