import Image from "next/image";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import WhyChooseUs from "@/components/WhyChooseUs";
import ServicesGrid from "@/components/ServicesGrid";
import VideoShowcase from "@/components/VideoShowcase";
import Testimonials from "@/components/Testimonials";
import ClientLogos from "@/components/ClientLogos";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />
      <Hero />
      <ClientLogos />
      <WhyChooseUs />
      <ServicesGrid />
      <VideoShowcase />
      <Testimonials />

      {/* Intro Section */}
      <section id="about" className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            About Joe Bohannon
          </h2>
          <p className="text-lg text-gray-600 mb-8 leading-relaxed">
            Joe Bohannon, owner of Optimum Dynamics, is a results-driven
            professional with over a decade of experience in high-definition video
            and film production. Based in Phoenix, Arizona, Joe brings a wealth of
            knowledge from working on major productions like "House Hunters
            International" and projects for brands like American Express and Ford
            Motor Company.
          </p>
          <p className="text-lg text-gray-600 leading-relaxed">
            Now applying his expertise to aerial cinematography, Joe combines his
            technical precision with a creative eye to deliver stunning drone
            footage. Whether it's for real estate, construction, or special
            events, Joe's commitment to quality ensures that every shot is
            captured with the same high standards that have defined his career in
            production sound.
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}
