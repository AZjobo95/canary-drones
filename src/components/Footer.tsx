import Link from 'next/link';
import { Facebook, Instagram, Youtube, Twitter, MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <Link href="/" className="text-2xl font-bold text-white mb-6 block">
              CANARY<span className="text-red-500">DRONES</span>
            </Link>
            <p className="text-gray-400 mb-6">
              Premier drone service provider delivering high-quality aerial photography and videography solutions.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors" aria-label="Facebook" rel="noopener noreferrer" target="_blank">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors" aria-label="Instagram" rel="noopener noreferrer" target="_blank">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors" aria-label="YouTube" rel="noopener noreferrer" target="_blank">
                <Youtube size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors" aria-label="Twitter" rel="noopener noreferrer" target="_blank">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-lg font-bold mb-6 border-b border-gray-700 pb-2 inline-block">Navigation</h3>
            <ul className="space-y-3">
              <li><Link href="/" className="text-gray-400 hover:text-red-500 transition-colors">Home</Link></li>
              <li><Link href="/services/" className="text-gray-400 hover:text-red-500 transition-colors">Services</Link></li>
              <li><Link href="/about/" className="text-gray-400 hover:text-red-500 transition-colors">About Us</Link></li>
              <li><Link href="/contact/" className="text-gray-400 hover:text-red-500 transition-colors">Contact</Link></li>
              <li><Link href="#" className="text-gray-400 hover:text-red-500 transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold mb-6 border-b border-gray-700 pb-2 inline-block">Services</h3>
            <ul className="space-y-3">
              <li><Link href="/services/residential-real-estate/" className="text-gray-400 hover:text-red-500 transition-colors">Real Estate</Link></li>
              <li><Link href="/services/construction-sites/" className="text-gray-400 hover:text-red-500 transition-colors">Construction</Link></li>
              <li><Link href="/services/events-weddings/" className="text-gray-400 hover:text-red-500 transition-colors">Events & Weddings</Link></li>
              <li><Link href="/services/thermal-inspections/" className="text-gray-400 hover:text-red-500 transition-colors">Thermal Inspections</Link></li>
              <li><Link href="/services/commercial-real-estate/" className="text-gray-400 hover:text-red-500 transition-colors">Video Production</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div id="contact">
            <h3 className="text-lg font-bold mb-6 border-b border-gray-700 pb-2 inline-block">Contact Info</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <Phone className="h-5 w-5 text-red-500 mr-3 mt-1 flex-shrink-0" />
                <span className="text-gray-400">602-617-8168</span>
              </li>
              <li className="flex items-start">
                <Mail className="h-5 w-5 text-red-500 mr-3 mt-1 flex-shrink-0" />
                <span className="text-gray-400">info@optimumdynamics.com</span>
              </li>
              <li className="flex items-start">
                <MapPin className="h-5 w-5 text-red-500 mr-3 mt-1 flex-shrink-0" />
                <span className="text-gray-400">P.O. Box 2773, Scottsdale, AZ 85252</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} Canary Drones. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
