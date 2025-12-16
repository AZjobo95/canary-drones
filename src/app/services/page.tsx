import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Home, Building2, HardHat, Camera, Search, Thermometer, CheckCircle } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Our Services | Canary Drones',
  description: 'Comprehensive drone services including real estate photography, construction monitoring, thermal inspections, and event coverage.',
};

const services = [
  {
    id: 'residential',
    title: 'Residential Real Estate',
    description: 'Elevate your property listings with stunning aerial imagery. We capture high-resolution photos and 4K video that highlight the property\'s best features and its surrounding neighborhood context.',
    features: ['High-Resolution Aerial Photos', '4K Cinematic Video Tours', 'Neighborhood Context Shots', '24-Hour Turnaround'],
    icon: Home,
    image: 'https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?auto=format&fit=crop&q=80',
    link: '/services/residential-real-estate/',
  },
  {
    id: 'commercial',
    title: 'Commercial Real Estate',
    description: 'Give investors and potential tenants a comprehensive view of your commercial property. Our drone services are perfect for office parks, retail centers, industrial complexes, and land development projects.',
    features: ['Large-Scale Site Overviews', 'Traffic Flow Analysis', 'Marketing Video Production', 'Detailed Property Mapping'],
    icon: Building2,
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80',
    link: '/services/commercial-real-estate/',
  },
  {
    id: 'construction',
    title: 'Construction Monitoring',
    description: 'Keep your project on track and stakeholders informed with regular aerial updates. We provide orthomosaic mapping, progress tracking, and safety inspections for construction sites of all sizes.',
    features: ['Orthomosaic Site Mapping', 'Progress Time-Lapse', 'Safety Inspection Imagery', '3D Modeling Data'],
    icon: HardHat,
    image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80',
    link: '/services/construction-sites/',
  },
  {
    id: 'events',
    title: 'Events & Weddings',
    description: 'Capture the scale and emotion of your special event from the sky. Our discreet, professional pilots work seamlessly with your ground team to provide unique perspectives of weddings, festivals, and corporate gatherings.',
    features: ['Live Streaming Capabilities', 'Cinematic Highlight Reels', 'Group Aerial Portraits', 'Discreet Operation'],
    icon: Camera,
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80',
    link: '/services/events-weddings/',
  },
  {
    id: 'search-rescue',
    title: 'Search & Rescue',
    description: 'When every second counts, our thermal-equipped drones provide critical support to first responders. We assist in locating missing persons and pets in difficult terrain, day or night.',
    features: ['Thermal Imaging', 'Night Vision Capabilities', 'Rapid Deployment', 'Real-Time Video Downlink'],
    icon: Search,
    image: 'https://images.unsplash.com/photo-1474044159687-1ee9fc5cfd1c?auto=format&fit=crop&q=80',
    link: '/services/search-rescue/',
  },
  {
    id: 'thermal',
    title: 'Thermal Inspections',
    description: 'Detect invisible issues before they become costly problems. Our thermal inspections identify roof leaks, insulation gaps, electrical hotspots, and solar panel defects with pinpoint accuracy.',
    features: ['Roof Moisture Detection', 'Solar Panel Efficiency Checks', 'Electrical System Audits', 'Detailed Thermal Reports'],
    icon: Thermometer,
    image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80',
    link: '/services/thermal-inspections/',
  },
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center text-white">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1473968512647-3e447244af8f?auto=format&fit=crop&q=80"
            alt="Drone Services Overview"
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-black/60" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Our Professional Services</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto text-gray-200">
            Delivering precision, quality, and innovation from the sky. Explore our range of specialized drone solutions tailored to your industry.
          </p>
        </div>
      </section>

      {/* Services List */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
          {services.map((service, index) => (
            <div key={service.id} id={service.id} className={`flex flex-col lg:flex-row gap-12 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
              
              {/* Image Side */}
              <div className="w-full lg:w-1/2 relative h-[400px] rounded-2xl overflow-hidden shadow-xl">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>

              {/* Content Side */}
              <div className="w-full lg:w-1/2">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 bg-red-50 rounded-full text-red-600">
                    <service.icon size={32} />
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900">{service.title}</h2>
                </div>
                
                <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                  {service.description}
                </p>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center text-gray-700">
                      <CheckCircle className="text-red-500 mr-2 h-5 w-5 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex gap-4">
                  <Link 
                    href={service.link}
                    className="inline-block bg-gray-900 text-white px-8 py-3 rounded-md font-bold hover:bg-gray-800 transition-colors shadow-md hover:shadow-lg"
                  >
                    View Details
                  </Link>
                  <Link 
                    href="/contact/" 
                    className="inline-block border-2 border-red-600 text-red-600 px-8 py-3 rounded-md font-bold hover:bg-red-50 transition-colors"
                  >
                    Request Quote
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Ready to Elevate Your Project?</h2>
          <p className="text-lg text-gray-600 mb-8">
            Contact us today to discuss your specific needs and get a custom quote.
          </p>
          <Link 
            href="/contact/" 
            className="inline-block bg-gray-900 text-white px-8 py-4 rounded-md font-bold hover:bg-gray-800 transition-colors"
          >
            Contact Us Now
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
