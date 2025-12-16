import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { CheckCircle, ArrowRight, Home } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Residential Real Estate Drone Services | Canary Drones',
  description: 'Professional aerial photography and videography for residential real estate. Sell homes faster with stunning drone imagery.',
};

export default function ResidentialRealEstatePage() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center text-white">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&q=80"
            alt="Residential Real Estate Drone View"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center justify-center p-3 bg-red-600/90 rounded-full mb-6 backdrop-blur-sm">
            <Home size={32} />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Residential Real Estate</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto text-gray-200">
            Elevate your property listings with stunning aerial imagery that captures the perfect angle every time.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Sell Homes Faster & For Higher Prices</h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                In today's competitive real estate market, high-quality visuals are essential. Our drone services provide a unique perspective that ground-level photography simply cannot match. We highlight the property's best features, the surrounding neighborhood, and the lifestyle it offers.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Whether it's a luxury estate, a suburban family home, or a city apartment complex, our professional pilots capture cinematic footage that engages potential buyers and sets your listing apart.
              </p>
              
              <div className="space-y-4">
                {[
                  'High-Resolution Aerial Photography (20MP+)',
                  '4K Cinematic Video Tours',
                  'Neighborhood & Amenity Context Shots',
                  '24-Hour Turnaround Time',
                  'MLS-Ready Edited Media'
                ].map((item) => (
                  <div key={item} className="flex items-center text-gray-700">
                    <CheckCircle className="text-red-600 mr-3 h-5 w-5 flex-shrink-0" />
                    <span className="font-medium">{item}</span>
                  </div>
                ))}
              </div>

              <div className="mt-10">
                <Link 
                  href="/#contact" 
                  className="inline-flex items-center bg-red-600 text-white px-8 py-3 rounded-md font-bold hover:bg-red-700 transition-colors shadow-lg hover:shadow-xl"
                >
                  Book a Shoot
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </div>
            </div>
            
            <div className="relative h-[600px] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80"
                alt="Luxury Home Aerial View"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Simple Process</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">We make it easy to get professional aerial media for your listings.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'Schedule',
                desc: 'Book your shoot online or give us a call. We coordinate with you to find the best time for lighting and weather.'
              },
              {
                step: '02',
                title: 'Capture',
                desc: 'Our FAA-certified pilot arrives on-site to capture stunning high-resolution photos and video of the property.'
              },
              {
                step: '03',
                title: 'Deliver',
                desc: 'We professionally edit the media and deliver it to you digitally within 24 hours, ready for MLS and marketing.'
              }
            ].map((item) => (
              <div key={item.step} className="bg-white p-8 rounded-xl shadow-md border border-gray-100 relative overflow-hidden">
                <div className="text-9xl font-bold text-gray-100 absolute -top-4 -right-4 select-none">{item.step}</div>
                <div className="relative z-10">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{item.title}</h3>
                  <p className="text-gray-600">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
