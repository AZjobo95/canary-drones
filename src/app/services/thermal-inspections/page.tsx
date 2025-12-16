import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { CheckCircle, ArrowRight, Thermometer } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Thermal Inspection Drone Services | Canary Drones',
  description: 'Detect invisible issues with precision thermal inspections. Roof leaks, solar panels, and electrical systems analysis.',
};

export default function ThermalInspectionsPage() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center text-white">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80"
            alt="Thermal Inspection Drone"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/60" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center justify-center p-3 bg-red-600/90 rounded-full mb-6 backdrop-blur-sm">
            <Thermometer size={32} />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Thermal Inspections</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto text-gray-200">
            See the unseen. Detect critical issues before they become costly failures with precision aerial thermography.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Preventative Maintenance from Above</h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Thermal imaging reveals what the naked eye cannot see. Our drone inspections provide a safe, efficient, and cost-effective way to identify structural and system anomalies. By detecting temperature differentials, we pinpoint moisture intrusion, energy loss, and equipment overheating.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                This non-destructive testing method allows facility managers and homeowners to address problems proactively, saving thousands in potential repair costs and preventing downtime.
              </p>
              
              <div className="space-y-4">
                {[
                  'Roof Moisture Detection',
                  'Solar Panel Efficiency Checks',
                  'Building Envelope Energy Audits',
                  'Electrical System Hotspots',
                  'Detailed Radiometric Reports'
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
                  Schedule an Inspection
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </div>
            </div>
            
            <div className="relative h-[600px] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1513828583688-c29a7f99ad13?auto=format&fit=crop&q=80"
                alt="Thermal Imaging Analysis"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Applications Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Inspection Applications</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Advanced diagnostics for infrastructure and buildings.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Commercial Roofing',
                desc: 'Identify trapped moisture under membrane roofs to target repairs instead of full replacements.'
              },
              {
                title: 'Solar Farms',
                desc: 'Quickly scan thousands of panels to find defective cells or strings that are reducing output.'
              },
              {
                title: 'Building Efficiency',
                desc: 'Visualize heat loss through windows, doors, and walls to improve insulation and lower energy bills.'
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
