import Image from 'next/image';

const clients = [
  { name: 'Client 1', logo: 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=200&h=100&fit=crop&auto=format' },
  { name: 'Client 2', logo: 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=200&h=100&fit=crop&auto=format' }, // Using placeholders
  { name: 'Client 3', logo: 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=200&h=100&fit=crop&auto=format' },
  { name: 'Client 4', logo: 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=200&h=100&fit=crop&auto=format' },
  { name: 'Client 5', logo: 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=200&h=100&fit=crop&auto=format' },
];

export default function ClientLogos() {
  return (
    <section className="py-12 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-gray-500 font-medium mb-8 uppercase tracking-widest text-sm">Trusted by Industry Leaders</p>
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
          {clients.map((client, index) => (
            <div key={index} className="relative h-12 w-32">
               {/* In a real app, use actual SVGs or transparent PNGs */}
               <div className="flex items-center justify-center h-full w-full bg-gray-100 rounded text-gray-400 font-bold text-xs">
                 {client.name} Logo
               </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
