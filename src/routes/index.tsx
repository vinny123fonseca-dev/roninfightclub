import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "../components/Navbar";
import { Hero } from "../components/Hero";
import { Modalities } from "../components/Modalities";
import { Gallery } from "../components/Gallery";
import { Testimonials } from "../components/Testimonials";
import { AppSection } from "../components/AppSection";
import { CTA } from "../components/CTA";
import { FAQ } from "../components/FAQ";
import { Footer } from "../components/Footer";

export const Route = createFileRoute("/")({
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Modalities />
        <Gallery />
        <Testimonials />
        <AppSection />
        <CTA />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
