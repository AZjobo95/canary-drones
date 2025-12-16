import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import WhyChooseUs from "@/components/WhyChooseUs";
import ServicesGrid from "@/components/ServicesGrid";
import VideoShowcase from "@/components/VideoShowcase";
import Testimonials from "@/components/Testimonials";
import ClientLogos from "@/components/ClientLogos";
import Footer from "@/components/Footer";
import { ArrowRight, Award, Camera, CheckCircle } from "lucide-react";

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

      {/* About Section */}
      <section id="about" className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Image Column */}
            <div className="relative order-2 lg:order-1">
              <div className="absolute -top-4 -left-4 w-full h-full bg-red-50 rounded-3xl transform -rotate-2"></div>
              <div className="absolute -bottom-4 -right-4 w-full h-full bg-gray-100 rounded-3xl transform rotate-2"></div>

              <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/joe-bohannon.webp"
                  alt="Joe Bohannon - Founder"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>

                <div className="absolute bottom-6 left-6 text-white">
                  <p className="font-bold text-xl">Joe Bohannon</p>
                  <p className="text-red-400 font-medium">Founder & Lead Pilot</p>
                </div>
              </div>
            </div>

            {/* Content Column */}
            <div className="order-1 lg:order-2">
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-red-50 text-red-700 text-sm font-bold mb-6 tracking-wide uppercase">
                <Award className="w-4 h-4 mr-2" />
                Expertise You Can Trust
              </div>

              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Meet the Pilot Behind{" "}
                <span className="text-red-600">Canary Drones</span>
              </h2>

              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Joe Bohannon, owner of{" "}
                <span className="font-semibold text-gray-900">
                  Optimum Dynamics
                </span>
                , brings over a decade of high-definition video and film production
                experience to the skies.
              </p>

              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                As a veteran Production Sound Mixer based in Phoenix, Joe has
                worked on major global productions like "House Hunters
                International" and "MLB: The Show." He applies that same "Get it
                right the first time" philosophy to every drone mission.
              </p>

              <div className="space-y-4 mb-10">
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-red-600 mr-3" />
                  <span className="text-gray-700 font-medium">
                    FAA Part 107 Certified Commercial Pilot
                  </span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-red-600 mr-3" />
                  <span className="text-gray-700 font-medium">
                    10+ Years in Professional Production
                  </span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-red-600 mr-3" />
                  <span className="text-gray-700 font-medium">
                    Fully Insured & Safety Focused
                  </span>
                </div>
              </div>

              <Link
                href="/about"
                className="inline-flex items-center px-8 py-4 border border-transparent text-base font-medium rounded-full text-white bg-red-600 hover:bg-red-700 transition-colors duration-300 shadow-lg hover:shadow-xl"
              >
                Read Full Bio
                <ArrowRight className="ml-2 -mr-1 w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
