import Image from 'next/image';
import Link from 'next/link';
import { Home, Building2, HardHat, Camera, Search, Thermometer } from 'lucide-react';

const services = [
	{
		title: 'Residential Real Estate',
		description:
			'Sell homes faster and for higher prices with professional aerial photography. We capture the perfect angles to showcase the property and neighborhood context.',
		icon: Home,
		image:
			'https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?auto=format&fit=crop&q=80',
		link: '/services/residential-real-estate/',
	},
	{
		title: 'Commercial Real Estate',
		description:
			'Reduce days on market by 32% with comprehensive drone packages. Perfect for office parks, retail centers, and land development projects.',
		icon: Building2,
		image:
			'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80',
		link: '/services/commercial-real-estate/',
	},
	{
		title: 'Construction Sites',
		description:
			'Track progress with orthomosaic site scans and time-lapse photography. Keep owners and stakeholders informed with regular aerial updates.',
		icon: HardHat,
		image:
			'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80',
		link: '/services/construction-sites/',
	},
	{
		title: 'Events & Weddings',
		description:
			'Capture the magic of your special day from a unique perspective. We provide discreet, professional coverage for weddings, festivals, and corporate events.',
		icon: Camera,
		image:
			'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80',
		link: '/services/events-weddings/',
	},
	{
		title: 'Search & Rescue',
		description:
			'Equipped with thermal cameras for day and night operations. We assist local authorities and organizations in locating missing persons or pets.',
		icon: Search,
		image:
			'https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&q=80',
		link: '/services/search-rescue/',
	},
	{
		title: 'Thermal Inspections',
		description:
			'Identify roof leaks, insulation gaps, and solar panel defects with precision thermal imaging. A cost-effective solution for maintenance surveys.',
		icon: Thermometer,
		image:
			'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80',
		link: '/services/thermal-inspections/',
	},
];

export default function ServicesGrid() {
	return (
		<section id="services" className="py-20 bg-white">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				<div className="text-center mb-16">
					<h2 className="text-red-600 font-bold tracking-wider uppercase mb-2">
						Our Expertise
					</h2>
					<h3 className="text-3xl md:text-4xl font-bold text-gray-900">
						Professional Drone Services
					</h3>
				</div>

				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
					{services.map((service) => (
						<div
							key={service.title}
							className="group bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col"
						>
							<div className="relative h-48 w-full overflow-hidden">
								<Image
									src={service.image}
									alt={service.title}
									fill
									className="object-cover transition-transform duration-500 group-hover:scale-110"
									sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 430px"
								/>
								<div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60" />
								<div className="absolute bottom-4 left-4 text-white flex items-center gap-2">
									<service.icon className="h-6 w-6" />
									<span className="font-bold text-lg">{service.title}</span>
								</div>
							</div>

							<div className="p-6 flex-grow flex flex-col justify-between">
								<p className="text-gray-600 mb-6 line-clamp-3">
									{service.description}
								</p>
								<Link
									href={service.link}
									className="inline-flex items-center text-red-600 font-semibold hover:text-red-700 transition-colors group-hover:translate-x-1 duration-300"
									aria-label={`Learn more about ${service.title}`}
								>
									Learn More
									<svg
										className="w-4 h-4 ml-2"
										fill="none"
										stroke="currentColor"
										viewBox="0 0 24 24"
									>
										<path
											strokeLinecap="round"
											strokeLinejoin="round"
											strokeWidth={2}
											d="M9 5l7 7-7 7"
										/>
									</svg>
								</Link>
							</div>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
