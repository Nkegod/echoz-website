import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import Services from "@/components/services";
import CTA from "@/components/cta";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#03010f] text-white">
      <Navbar />
      <Hero />
      <Services />
      <CTA />
      <Footer />
    </main>
  );
}