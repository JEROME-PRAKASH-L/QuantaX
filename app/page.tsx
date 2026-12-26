import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Portfolio from "@/components/Portfolio";
import Contact from "@/components/Contact";
import { About, Journey } from "@/components/Story";
export default function Page() {
  return (
    <main>
      <Hero />
      <About />
      <Services />
      <Portfolio />
      <Journey />
      <Contact />
    </main>
  );
}
