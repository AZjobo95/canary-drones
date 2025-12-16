import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { CheckCircle, Award, Users, Camera } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About Us | Canary Drones',
  description: 'Learn about Joe Bohannon and the team at Canary Drones. Over a decade of experience in high-definition video and film production.',
};

export default function AboutPage() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center text-white">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1506953823976-52e1fdc0149a?auto=format&fit=crop&q=80"
            alt="Drone Pilot Team"
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-black/60" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">About Us</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto text-gray-200">
            Precision, professionalism, and a passion for capturing the perfect shot.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Image Column */}
            <div className="relative order-2 lg:order-1">
              {/* Decorative background elements */}
              <div className="absolute -top-4 -left-4 w-full h-full bg-red-50 rounded-3xl transform -rotate-2 transition-transform hover:rotate-0 duration-500"></div>
              <div className="absolute -bottom-4 -right-4 w-full h-full bg-gray-100 rounded-3xl transform rotate-2 transition-transform hover:rotate-0 duration-500"></div>
              
              <div className="relative h-[600px] rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
                <Image
                  src="/joe-bohannon.webp"
                  alt="Joe Bohannon - Founder"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60"></div>
              </div>
              
              {/* Floating Quote Card */}
              <div className="absolute bottom-8 left-8 right-8 md:right-auto bg-white/95 backdrop-blur-sm p-6 rounded-xl shadow-lg border-l-4 border-red-600 md:max-w-sm transform translate-y-4 lg:translate-y-8">
                <p className="text-gray-800 font-medium italic text-lg">"Get it right the first time, every time."</p>
                <p className="text-red-600 text-sm font-bold mt-2 uppercase tracking-wider">- Joe Bohannon</p>
              </div>
            </div>

            {/* Content Column */}
            <div className="order-1 lg:order-2">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-red-50 text-red-700 text-sm font-bold mb-6 tracking-wide uppercase">
                <Award className="w-4 h-4 mr-2" />
                Founder & Lead Pilot
              </div>
              
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                Meet <span className="text-red-600">Joe Bohannon</span>
              </h2>
              
              <div className="prose prose-lg text-gray-600 mb-10">
                <p className="mb-6 leading-relaxed">
                  Joe Bohannon, owner of <span className="font-semibold text-gray-900">Optimum Dynamics</span>, is a results-driven professional with over a decade of experience in high-definition video and film production.
                </p>
                <p className="leading-relaxed">
                  As a veteran Production Sound Mixer based in Phoenix, Arizona, Joe has worked on major productions worldwide, including <span className="italic text-gray-800">"House Hunters International,"</span> <span className="italic text-gray-800">"MLB: The Show,"</span> and campaigns for global brands like American Express and Ford Motor Company.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-start p-4 rounded-xl bg-gray-50 hover:bg-red-50 transition-colors duration-300 group border border-gray-100 hover:border-red-100">
                  <div className="bg-white p-3 rounded-lg shadow-sm group-hover:shadow-md transition-all mr-4 text-red-600 group-hover:text-red-700">
                    <Award className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">FAA Part 107</h4>
                    <p className="text-sm text-gray-500 mt-1">Certified Commercial Pilot</p>
                  </div>
                </div>

                <div className="flex items-start p-4 rounded-xl bg-gray-50 hover:bg-red-50 transition-colors duration-300 group border border-gray-100 hover:border-red-100">
                  <div className="bg-white p-3 rounded-lg shadow-sm group-hover:shadow-md transition-all mr-4 text-red-600 group-hover:text-red-700">
                    <Camera className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">10+ Years Exp.</h4>
                    <p className="text-sm text-gray-500 mt-1">Film & TV Production</p>
                  </div>
                </div>

                <div className="flex items-start p-4 rounded-xl bg-gray-50 hover:bg-red-50 transition-colors duration-300 group border border-gray-100 hover:border-red-100">
                  <div className="bg-white p-3 rounded-lg shadow-sm group-hover:shadow-md transition-all mr-4 text-red-600 group-hover:text-red-700">
                    <Users className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Pro Crew</h4>
                    <p className="text-sm text-gray-500 mt-1">Expert Team Available</p>
                  </div>
                </div>

                <div className="flex items-start p-4 rounded-xl bg-gray-50 hover:bg-red-50 transition-colors duration-300 group border border-gray-100 hover:border-red-100">
                  <div className="bg-white p-3 rounded-lg shadow-sm group-hover:shadow-md transition-all mr-4 text-red-600 group-hover:text-red-700">
                    <CheckCircle className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Fully Insured</h4>
                    <p className="text-sm text-gray-500 mt-1">Complete Liability Coverage</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Our Mission</h2>
          <p className="text-xl text-gray-600 leading-relaxed italic">
            "To provide our clients with the highest quality aerial imagery and data, delivered with the professionalism and reliability that comes from years of experience in the film and television industry. We strive to be not just a service provider, but a trusted partner in your success."
          </p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-red-600 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">Ready to Work With Us?</h2>
          <p className="text-xl text-red-100 mb-8 max-w-2xl mx-auto">
            Let's discuss your project and how we can help you achieve your goals from a new perspective.
          </p>
          <Link 
            href="/contact/" 
            className="inline-block bg-white text-red-600 px-8 py-4 rounded-md font-bold hover:bg-gray-100 transition-colors shadow-lg"
          >
            Get in Touch
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
