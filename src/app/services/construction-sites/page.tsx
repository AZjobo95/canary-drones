import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { CheckCircle, ArrowRight, HardHat } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Construction Monitoring Drone Services | Canary Drones',
  description: 'Track construction progress, improve safety, and keep stakeholders informed with regular aerial monitoring and mapping.',
};

export default function ConstructionSitesPage() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center text-white">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80"
            alt="Construction Site Aerial View"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center justify-center p-3 bg-red-600/90 rounded-full mb-6 backdrop-blur-sm">
            <HardHat size={32} />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Construction Monitoring</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto text-gray-200">
            Keep your project on track, on budget, and safe with actionable aerial data and progress tracking.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Data-Driven Construction Management</h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Modern construction projects demand modern monitoring solutions. Our drone services provide project managers, stakeholders, and investors with a clear, real-time view of site progress.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                From initial site surveys to final as-built documentation, we support every phase of construction. Identify potential issues early, verify subcontractor work, and maintain a comprehensive digital record of your build.
              </p>
              
              <div className="space-y-4">
                {[
                  'Orthomosaic Site Mapping',
                  'Progress Time-Lapse Videos',
                  'Safety Inspection Imagery',
                  '3D Modeling & Volumetric Measurements',
                  'Stakeholder Reporting Packages'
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
                  Discuss Your Project
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </div>
            </div>
            
            <div className="relative h-[600px] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1590644365607-1c5a38d07399?auto=format&fit=crop&q=80"
                alt="Construction Progress"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Monitor from the Sky?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Efficiency, safety, and communication improvements for your job site.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Improved Communication',
                desc: 'Keep remote stakeholders and owners aligned with visual proof of progress, reducing unnecessary site visits.'
              },
              {
                title: 'Enhanced Safety',
                desc: 'Inspect hard-to-reach or dangerous areas without putting personnel at risk. Identify safety hazards from above.'
              },
              {
                title: 'Dispute Resolution',
                desc: 'Maintain an indisputable visual timeline of the project to resolve conflicts and verify completed work.'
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
