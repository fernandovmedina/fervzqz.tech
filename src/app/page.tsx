import MathBackdrop from "@/components/MathBackdrop";
import Navbar from "@/components/Navbar";
import Hero from "@/sections/Hero";
import About from "@/sections/About";
import Experience from "@/sections/Experience";
import TechStack from "@/sections/TechStack";
import Projects from "@/sections/Projects";
import Activity from "@/sections/Activity";
import Achievements from "@/sections/Achievements";
import Education from "@/sections/Education";
import Contact from "@/sections/Contact";
import Footer from "@/sections/Footer";
import { sectionMath } from "@/data/math";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="bg-[#0f0f0f]">
        <MathBackdrop {...sectionMath.hero} over>
          <Hero />
        </MathBackdrop>
        <MathBackdrop {...sectionMath.about}>
          <About />
        </MathBackdrop>
        <MathBackdrop {...sectionMath.experience}>
          <Experience />
        </MathBackdrop>
        <MathBackdrop {...sectionMath.stack}>
          <TechStack />
        </MathBackdrop>
        <MathBackdrop {...sectionMath.projects}>
          <Projects />
        </MathBackdrop>
        <MathBackdrop {...sectionMath.activity}>
          <Activity />
        </MathBackdrop>
        <MathBackdrop {...sectionMath.achievements}>
          <Achievements />
        </MathBackdrop>
        <MathBackdrop {...sectionMath.education}>
          <Education />
        </MathBackdrop>
        <MathBackdrop {...sectionMath.contact} over>
          <Contact />
        </MathBackdrop>
      </main>
      <Footer />
    </>
  );
}
