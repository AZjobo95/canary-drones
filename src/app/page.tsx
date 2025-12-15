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
            Welcome to Canary Drones
          </h2>
          <p className="text-lg text-gray-600 mb-8 leading-relaxed">
            At Canary Drones, we are dedicated to providing the highest quality
            drone services to meet the needs of our clients. Our team of
            experienced and licensed pilots use the latest drone technology to
            capture stunning aerial footage, conduct aerial inspections, and
            provide a variety of other drone services.
          </p>
          <p className="text-lg text-gray-600 leading-relaxed">
            Whether you are a homeowner looking to inspect your roof or a business
            owner in need of aerial photography or videography, we have the
            expertise and equipment to get the job done right.
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}
