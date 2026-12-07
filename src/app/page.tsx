import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Templates from "@/components/Templates";
import Pricing from "@/components/Pricing";
import Process from "@/components/Process";
import ExtraServices from "@/components/ExtraServices";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppBtn from "@/components/WhatsAppBtn";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <Templates />
        <Pricing />
        <Process />
        <ExtraServices />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <WhatsAppBtn />
    </>
  );
}
