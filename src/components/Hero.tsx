import Link from 'next/link';
import Image from 'next/image';

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1473968512647-3e447244af8f?auto=format&fit=crop&q=80"
          alt="Drone Aerial Photography"
          fill
          className="object-cover"
          priority={true}
          loading="eager"
          fetchPriority="high"
          placeholder="blur"
          blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAMCAgMCAgMDAwMEAwMEBQgFBQQEBQoHBwYIDAoMDAsKCwsNDhIQDQ4RDgsLEBYQERMUFRUVDA8XGBYUGBIUFRT/2wBDAQMEBAUEBQkFBQkUDQsNCRQUFQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQX/wAARCAADAAQDAREAAhEBAxEB/8QABwAAAgMBAQAAAAAAAAAAAAAAAwQCBQYAB//EABgBAAMBAQAAAAAAAAAAAAAAAAABAgME/8QAFAEBAAAAAAAAAAAAAAAAAAAAAP/EABQRAQAAAAAAAAAAAAAAAAAAAAD/2gAMAwEAAhEDEQA/AHJ1jXqH/9k="
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <h2 className="text-red-500 font-bold tracking-wider uppercase mb-4 text-sm md:text-base animate-fade-in-up">
          Canary Drones
        </h2>
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white mb-6 leading-tight animate-fade-in-up delay-100">
          Drone Photography <br className="hidden md:block" />
          & Video Production
        </h1>
        <p className="text-lg md:text-xl text-gray-200 mb-10 max-w-2xl mx-auto animate-fade-in-up delay-200">
          Professional aerial services for real estate, construction, and events. 
          FAA licensed pilots delivering stunning 4K visuals.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up delay-300">
          <Link 
            href="/contact/" 
            className="bg-red-600 text-white px-8 py-4 rounded-md font-bold text-lg hover:bg-red-700 transition-transform hover:scale-105 shadow-lg"
          >
            Schedule Now
          </Link>
          <Link 
            href="/services/" 
            className="bg-white/10 backdrop-blur-sm border-2 border-white text-white px-8 py-4 rounded-md font-bold text-lg hover:bg-white hover:text-gray-900 transition-all hover:scale-105"
          >
            View Services
          </Link>
        </div>
      </div>
    </section>
  );
}
