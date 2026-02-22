
import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { Products } from "@/components/products";
import { Testimonials } from "@/components/testimonials";
import { CTASection } from "@/components/cta-section";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col font-body selection:bg-primary/20">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Products />
        <Testimonials />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
