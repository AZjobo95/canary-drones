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
            and film production. As a veteran Production Sound Mixer based in
            Phoenix, Arizona, Joe has worked on major productions worldwide,
            including "House Hunters International," "MLB: The Show," and
            campaigns for global brands like American Express and Ford Motor
            Company.
          </p>
          <p className="text-lg text-gray-600 mb-8 leading-relaxed">
            Known for being knowledgeable, personable, and flexible, Joe's
            philosophy is simple: "Get it right the first time, every time." He
            brings this same dedication to precision and quality to Canary Drones.
            By combining his deep understanding of production workflows with
            advanced aerial cinematography, Joe ensures that every project—whether
            real estate, construction, or creative—is executed with the highest
            professional standards.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-12 opacity-60 grayscale">
            {/* Placeholder for client logos or equipment brands if needed, 
                but for now just text is updated as requested. 
                The ClientLogos component is already above. */}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
