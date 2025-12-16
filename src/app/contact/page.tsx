import { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ContactForm from '@/components/ContactForm';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Contact Us | Canary Drones',
  description: 'Get in touch with Canary Drones for your aerial photography and videography needs. Serving Phoenix, Scottsdale, and beyond.',
};

export default function ContactPage() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />
      
      {/* Header */}
      <section className="bg-gray-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Contact Us</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Have a project in mind? We'd love to hear from you. Reach out today for a free consultation and quote.
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Contact Info */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Get In Touch</h2>
              <p className="text-lg text-gray-600 mb-10 leading-relaxed">
                Whether you need a quick quote for a real estate shoot or want to discuss a complex construction monitoring project, our team is ready to assist you. We pride ourselves on our responsiveness and customer service.
              </p>

              <div className="space-y-8">
                <div className="flex items-start">
                  <div className="bg-red-50 p-3 rounded-full mr-4">
                    <Phone className="h-6 w-6 text-red-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">Phone</h3>
                    <p className="text-gray-600 mb-1">Mon-Fri from 8am to 6pm</p>
                    <a href="tel:602-617-8168" className="text-xl font-semibold text-red-600 hover:text-red-700">
                      602-617-8168
                    </a>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-red-50 p-3 rounded-full mr-4">
                    <MapPin className="h-6 w-6 text-red-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">Office</h3>
                    <p className="text-gray-600 mb-1">Come say hello at our office HQ.</p>
                    <p className="text-xl font-semibold text-gray-900">
                      P.O. Box 2773<br />
                      Scottsdale, AZ 85252
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <ContactForm />
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
