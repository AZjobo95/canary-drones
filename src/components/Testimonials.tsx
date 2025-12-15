import { Star } from 'lucide-react';

const testimonials = [
  {
    content: "Canary Drones provided exceptional service for our commercial real estate listing. The aerial shots were breathtaking and helped us sell the property in record time.",
    author: "Sarah Johnson",
    role: "Real Estate Agent",
    rating: 5
  },
  {
    content: "We used them for construction progress monitoring. The orthomosaic maps were incredibly detailed and helped our team stay on track. Highly recommended!",
    author: "Michael Chen",
    role: "Project Manager",
    rating: 5
  },
  {
    content: "The video they produced for our wedding was magical. They captured moments we didn't even see. Professional, unobtrusive, and talented.",
    author: "Emily & David",
    role: "Newlyweds",
    rating: 5
  }
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-red-600 font-bold tracking-wider uppercase mb-2">Testimonials</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-gray-900">What Our Clients Say</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-600 mb-6 italic">"{testimonial.content}"</p>
              <div>
                <p className="font-bold text-gray-900">{testimonial.author}</p>
                <p className="text-sm text-gray-500">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
