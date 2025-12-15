import { CheckCircle, Clock, Award, ShieldCheck } from 'lucide-react';

const features = [
  {
    name: 'Dramatic Drone Photography',
    description: 'Capture stunning aerial angles that showcase your property in the best light.',
    icon: CheckCircle,
  },
  {
    name: 'Spectacular Videos',
    description: 'Cinematic 4K video production that tells a compelling story.',
    icon: Award,
  },
  {
    name: 'Fast Turn Around Time',
    description: 'Get your edited photos and videos within 24-48 hours.',
    icon: Clock,
  },
  {
    name: 'FAA Licensed & Insured',
    description: 'Fully licensed pilots insured up to $5,000,000 for your peace of mind.',
    icon: ShieldCheck,
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why Choose Us?</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Don't settle for ordinary drone services. Choose Canary Drones for the highest quality and most innovative solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature) => (
            <div key={feature.name} className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100 text-center group">
              <div className="inline-flex items-center justify-center p-3 bg-red-50 text-red-600 rounded-full mb-6 group-hover:bg-red-600 group-hover:text-white transition-colors">
                <feature.icon className="h-8 w-8" aria-hidden="true" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.name}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
