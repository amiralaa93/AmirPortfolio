import NavBar from "@/components/Navbar";
import { Hero } from "@/sections/Hero";
// import MovingImages from "@/components/MovingImages";
import ProjectsPortfolio from "@/sections/Projects";
import TechStack from "@/sections/TechStack";
import ContactSection from "@/sections/Contact";
import AboutMe from "@/sections/AboutMe";
import Features from "@/sections/Features";

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-cente overflow-x-hidden">
      <NavBar />
      <Hero />
      <AboutMe />
      {/* <Features /> */}
      <ProjectsPortfolio />
      <TechStack />
      <ContactSection />
      {/* <MovingImages />  */}
    </main>
  );
}