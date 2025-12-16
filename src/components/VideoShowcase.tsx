import { Play } from 'lucide-react';
import Image from 'next/image';

export default function VideoShowcase() {
  return (
    <section className="py-20 bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-red-500 font-bold tracking-wider uppercase mb-2">Video Production</h2>
            <h3 className="text-3xl md:text-4xl font-bold mb-6">Cinematic Offering Memorandums</h3>
            <p className="text-gray-300 mb-6 text-lg">
              We take your offering memorandum and create a custom video to match. 
              Do you want to impress your investors and give yourself an edge to quickly capture their interest?
            </p>
            <ul className="space-y-4 mb-8">
              <li className="flex items-center">
                <div className="bg-red-600 rounded-full p-1 mr-3">
                  <Play size={12} fill="white" />
                </div>
                <span className="text-xl font-semibold">Videos sell properties 68% FASTER</span>
              </li>
              <li className="flex items-center">
                <div className="bg-red-600 rounded-full p-1 mr-3">
                  <Play size={12} fill="white" />
                </div>
                <span className="text-xl font-semibold">Properties sell for MORE MONEY</span>
              </li>
            </ul>
            <button className="bg-white text-black px-8 py-3 rounded-md font-bold hover:bg-gray-200 transition-colors">
              View Portfolio
            </button>
          </div>
          
          <div className="relative aspect-video bg-gray-800 rounded-xl overflow-hidden shadow-2xl border border-gray-700 group cursor-pointer">
            <Image
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80"
              alt="Commercial Real Estate Video Thumbnail"
              fill
              className="object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-black/60 to-black/20 flex items-center justify-center">
              <div className="w-20 h-20 bg-red-600/90 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform backdrop-blur-sm">
                <Play size={32} fill="white" className="ml-1" />
              </div>
            </div>
            <div className="absolute bottom-4 left-4 right-4">
              <p className="text-white font-bold text-lg drop-shadow-md">Commercial Real Estate Showcase</p>
              <p className="text-gray-200 text-sm drop-shadow-md">4K Drone Footage • 2:30</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
