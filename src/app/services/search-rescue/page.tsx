import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { CheckCircle, ArrowRight, Search } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Search & Rescue Drone Services | Canary Drones',
  description: 'Critical aerial support for search and rescue operations. Thermal imaging and rapid deployment for emergency situations.',
};

export default function SearchRescuePage() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center text-white">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&q=80"
            alt="Grand Canyon Search Area"
            fill
            className="object-cover"
            priority={true}
            loading="eager"
            fetchPriority="high"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-black/60" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center justify-center p-3 bg-red-600/90 rounded-full mb-6 backdrop-blur-sm">
            <Search size={32} />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Search & Rescue Support</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto text-gray-200">
            Rapid deployment aerial support when every second counts. Assisting first responders with advanced thermal technology.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Technology That Saves Lives</h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                In search and rescue operations, time and perspective are critical. Our drones can cover vast areas of difficult terrain in minutes, providing real-time situational awareness to command centers and ground teams.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Equipped with high-resolution thermal cameras, we can detect heat signatures of missing persons or pets even in dense foliage or total darkness. We work as a force multiplier for local authorities and volunteer organizations.
              </p>
              
              <div className="space-y-4 mb-8">
                {[
                  'Thermal Imaging',
                  'Night Vision Capabilities',
                  'Rapid Deployment',
                  'Real-Time Video Downlink',
                  'Coordination with Ground Teams'
                ].map((item) => (
                  <div key={item} className="flex items-center">
                    <CheckCircle className="text-red-600 mr-3 h-5 w-5 flex-shrink-0" />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>

              <Link 
                href="/contact/" 
                className="inline-flex items-center bg-red-600 text-white px-6 py-3 rounded-md font-bold hover:bg-red-700 transition-colors"
              >
                Contact for Support <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </div>
            
            <div className="relative h-[600px] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&q=80"
                alt="Rugged Terrain Search Area"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Mission Capabilities</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Specialized support for various emergency scenarios.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Missing Persons',
                desc: 'Quickly scan large areas of wilderness or urban environments to locate individuals in distress.'
              },
              {
                title: 'Disaster Response',
                desc: 'Assess damage and identify hazards after storms, floods, or fires to guide safe rescue efforts.'
              },
              {
                title: 'Pet Recovery',
                desc: 'Use thermal technology to locate lost pets in wooded areas or at night when visibility is low.'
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
