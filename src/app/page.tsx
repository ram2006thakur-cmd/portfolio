import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Resume from "@/components/Resume";
import Contact from "@/components/Contact";
import Navigation from "@/components/Navigation";

export default function Home() {
  return (
    <main className="bg-black min-h-screen text-white selection:bg-white selection:text-black">
      {/* Navigation - Premium Auto-hiding Glass Header */}
      <Navigation />

      <Hero />
      <About />
      <Projects />
      <Resume />
      <Contact />
    </main>
  );
}
