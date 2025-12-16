import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { CheckCircle, ArrowRight, Camera } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Event & Wedding Drone Photography | Canary Drones',
  description: 'Capture the magic of your special events with professional drone cinematography. Weddings, festivals, and corporate events.',
};

export default function EventsWeddingsPage() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center text-white">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80"
            alt="Wedding Event Aerial View"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center justify-center p-3 bg-red-600/90 rounded-full mb-6 backdrop-blur-sm">
            <Camera size={32} />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Events & Weddings</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto text-gray-200">
            Capture the scale, emotion, and beauty of your special moments from a breathtaking new perspective.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Unforgettable Aerial Cinematography</h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Your event is a once-in-a-lifetime experience. Our drone services add a cinematic quality to your memories that ground cameras simply can't achieve. We capture the grandeur of the venue, the energy of the crowd, and the intimate moments in between.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                We work seamlessly with your ground photographers and videographers to ensure comprehensive coverage without being intrusive. Our pilots are professionals who prioritize safety and discretion.
              </p>
              
              <div className="space-y-4">
                {[
                  'Cinematic Highlight Reels',
                  'Live Streaming Capabilities',
                  'Group Aerial Portraits',
                  'Discreet & Safe Operation',
                  'Coordination with Ground Teams'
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
                  Check Availability
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </div>
            </div>
            
            <div className="relative h-[600px] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1533174072545-e8d4aa97edf9?auto=format&fit=crop&q=80"
                alt="Outdoor Event Aerial"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Event Types Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Perfect For Any Occasion</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">We bring a higher perspective to events of all sizes.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Weddings',
                desc: 'From the venue reveal to the exit, capture the romance and setting of your big day.'
              },
              {
                title: 'Festivals & Concerts',
                desc: 'Showcase the crowd size, stage setup, and overall atmosphere for marketing and recaps.'
              },
              {
                title: 'Corporate Events',
                desc: 'Document company retreats, outdoor team building, and grand openings with professional polish.'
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
