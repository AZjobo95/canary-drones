import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { CheckCircle, ArrowRight, Building2 } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Commercial Real Estate Drone Services | Canary Drones',
  description: 'Comprehensive aerial solutions for commercial real estate. Showcase office parks, retail centers, and development projects.',
};

export default function CommercialRealEstatePage() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center text-white">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80"
            alt="Commercial Real Estate Drone View"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center justify-center p-3 bg-red-600/90 rounded-full mb-6 backdrop-blur-sm">
            <Building2 size={32} />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Commercial Real Estate</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto text-gray-200">
            Give investors and tenants the big picture with comprehensive aerial views of your commercial properties.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Accelerate Your Commercial Deals</h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Commercial properties require a different perspective. Our drone services help you showcase location, access, traffic flow, and proximity to key amenities in a way that ground photography simply can't.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                We specialize in creating marketing assets for office parks, retail centers, industrial complexes, and large-scale land development projects. Reduce days on market and attract high-quality tenants with professional aerial data.
              </p>
              
              <div className="space-y-4">
                {[
                  'Large-Scale Site Overviews',
                  'Traffic Flow & Access Analysis',
                  'Proximity to Amenities Visualization',
                  'Marketing Video Production',
                  'Detailed Property Mapping'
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
                  Request a Quote
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </div>
            </div>
            
            <div className="relative h-[600px] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1464938050520-ef2270bb8ce8?auto=format&fit=crop&q=80"
                alt="Office Building Aerial"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Ideal For All Commercial Assets</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Tailored solutions for every sector of the commercial market.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Retail & Shopping Centers',
                desc: 'Showcase anchor tenants, parking capacity, and highway visibility to attract new businesses.'
              },
              {
                title: 'Office Parks',
                desc: 'Highlight campus layouts, green spaces, and employee amenities to attract top-tier companies.'
              },
              {
                title: 'Industrial & Logistics',
                desc: 'Demonstrate loading dock access, yard space, and transportation routes for logistics planning.'
              }
            ].map((item) => (
              <div key={item.title} className="bg-white p-8 rounded-xl shadow-md border border-gray-100">
                <h3 className="text-xl font-bold text-gray-900 mb-4">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
