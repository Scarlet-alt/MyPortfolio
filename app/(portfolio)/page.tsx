import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";
import { Journey } from "@/components/Journey";
import { Skills } from "@/components/Skills";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { getProjectSummaries } from "@/sanity/lib/fetchProjects";

export default async function Home() {
  const projects = await getProjectSummaries();

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Projects projects={projects} />
        <Journey />
        <Skills />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
