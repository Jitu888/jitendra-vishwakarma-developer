import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { CvProvider } from "@/components/cv/CvProvider";

export default function Home() {
  return (
    <CvProvider>
      <div className="flex min-h-full flex-1 flex-col bg-[var(--background-deep)]">
        <Header />
        <main className="flex-1">
          <Hero />
          <Skills />
          <Projects />
          <Contact />
        </main>
        <Footer />
      </div>
    </CvProvider>
  );
}
