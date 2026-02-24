import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ServiceCards from "@/components/ServiceCards";
import ImpactSection from "@/components/ImpactSection";
import TestimonialCards from "@/components/TestimonialCards";
import Footer from "@/components/Footer";
import Button from "@/components/Button";

export default function Home() {
  return (
    <main className="min-h-screen font-sans text-neutral-900 selection:bg-neutral-900/5 selection:text-neutral-900 grid-lines">
      <Navbar />

      <div className="pt-20">
        <Hero />
        <ServiceCards />
        <ImpactSection />
        <TestimonialCards />

        <section
          data-scroll-section
          className="px-6 py-24 md:px-8 md:py-32 lg:py-36"
        >
          <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
            <p className="text-xs uppercase tracking-[0.3em] text-neutral-500">
              Final check-in
            </p>
            <h2 className="mt-6 font-space text-3xl md:text-5xl tracking-tight text-neutral-900">
              Ready to build the calmest version of your company?
            </h2>
            <p className="mt-5 max-w-2xl text-sm md:text-base text-neutral-600">
              If you&apos;re done duct-taping tools and firefighting ops,
              let&apos;s design an operating system that makes growth feel
              boring—in the best way.
            </p>
            <div className="mt-10">
              <Button text="Schedule your strategy call" />
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </main>
  );
}