import { Link } from 'react-router-dom';
import {
  Package,
  Truck,
  Globe,
  Shield,
  Star,
  ArrowRight,
  CheckCircle,
  Plane,
  MapPin,
} from 'lucide-react';

const services = [
  {
    icon: Truck,
    title: 'Domestic Delivery',
    description: 'Fast and reliable deliveries across all of Spain with same-day options available.',
    link: '/services#domestic',
  },
  {
    icon: Globe,
    title: 'International Shipping',
    description: 'Worldwide shipping to over 200 countries with full tracking and insurance.',
    link: '/services#international',
  },
  {
    icon: Plane,
    title: 'Express Service',
    description: 'Urgent deliveries with guaranteed next-day or same-day delivery options.',
    link: '/services#express',
  },
  {
    icon: Package,
    title: 'Business Solutions',
    description: 'Tailored logistics solutions for businesses of all sizes with volume discounts.',
    link: '/services#business',
  },
];

const trustIndicators = [
  { icon: Shield, label: 'Secure & Insured', description: 'Full protection' },
  { icon: Globe, label: 'Global Network', description: 'Worldwide reach' },
  { icon: Truck, label: 'Fast Delivery', description: 'Quick turnaround' },
  { icon: CheckCircle, label: 'Reliable Service', description: 'On-time delivery' },
];

const testimonials = [
  {
    name: 'Maria Garcia',
    company: 'TechStart Madrid',
    content: 'Express Global has been our logistics partner for 3 years. Their reliability and customer service are unmatched. Highly recommended for any business.',
    rating: 5,
    image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
  },
  {
    name: 'Carlos Rodriguez',
    company: 'Iberian Imports',
    content: 'The international shipping service is exceptional. Our packages arrive on time, every time. The tracking system gives us complete peace of mind.',
    rating: 5,
    image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
  },
  {
    name: 'Ana Martinez',
    company: 'Barcelona Boutique',
    content: 'We switched to Express Global last year and have seen a significant improvement in our delivery times and customer satisfaction scores.',
    rating: 5,
    image: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
  },
];

const features = [
  'Real-time package tracking',
  'Insurance coverage up to €50,000',
  'Dedicated account manager',
  'API integration available',
  'Temperature-controlled shipping',
  'Customs clearance support',
];

export default function HomePage() {
  return (
    <div>
      <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl lg:text-6xl font-bold leading-tight mb-6">
                Delivering Excellence
                <span className="block text-emerald-400">Across the Globe</span>
              </h1>
              <p className="text-xl text-slate-300 mb-8 leading-relaxed">
                Fast, reliable, and secure delivery services for businesses and individuals.
                From local shipments to international logistics, we've got you covered.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/pricing"
                  className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-lg font-semibold transition-all hover:shadow-lg hover:shadow-emerald-600/25"
                >
                  Get a Free Quote
                  <ArrowRight className="h-5 w-5" />
                </Link>
                <Link
                  to="/track"
                  className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-lg font-semibold transition-all border border-white/20"
                >
                  <Package className="h-5 w-5" />
                  Track Package
                </Link>
              </div>
            </div>
            <div className="hidden lg:block relative">
              <img
                src="https://images.pexels.com/photos/4391486/pexels-photo-4391486.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Delivery truck"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-br from-emerald-50 via-white to-slate-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {trustIndicators.map((indicator) => (
              <div
                key={indicator.label}
                className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
              >
                <div className="flex items-center gap-4">
                  <div className="bg-emerald-100 p-3 rounded-lg flex-shrink-0">
                    <indicator.icon className="h-6 w-6 text-emerald-600" />
                  </div>
                  <div>
                    <div className="font-semibold text-slate-900">{indicator.label}</div>
                    <div className="text-sm text-slate-600">{indicator.description}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
              Our Services
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Comprehensive delivery solutions tailored to meet your needs, from local packages to global freight.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service) => (
              <Link
                key={service.title}
                to={service.link}
                className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all group border border-slate-100"
              >
                <div className="bg-emerald-100 w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:bg-emerald-600 transition-colors">
                  <service.icon className="h-7 w-7 text-emerald-600 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-slate-600 mb-4">{service.description}</p>
                <span className="inline-flex items-center gap-2 text-emerald-600 font-medium group-hover:gap-3 transition-all">
                  Learn more <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-6">
                Why Choose Express Global?
              </h2>
              <p className="text-xl text-slate-600 mb-8">
                With over 15 years of experience in the logistics industry, we've built
                a reputation for reliability, speed, and exceptional customer service.
              </p>
              <div className="grid sm:grid-cols-2 gap-4 mb-8">
                {features.map((feature) => (
                  <div key={feature} className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-emerald-600 flex-shrink-0" />
                    <span className="text-slate-700">{feature}</span>
                  </div>
                ))}
              </div>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-emerald-600 font-semibold hover:gap-3 transition-all"
              >
                Learn more about us <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/4246120/pexels-photo-4246120.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Warehouse operations"
                className="rounded-2xl shadow-xl"
              />
              <div className="absolute -top-6 -right-6 bg-emerald-600 text-white p-6 rounded-xl shadow-xl">
                <div className="flex items-center gap-3">
                  <Shield className="h-8 w-8" />
                  <div>
                    <p className="text-sm opacity-80">Fully Insured</p>
                    <p className="text-xl font-bold">Up to €50K</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Service Coverage
            </h2>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">
              With offices in major cities and partnerships worldwide, we deliver wherever you need.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-slate-800 p-8 rounded-2xl">
              <div className="flex items-center gap-3 mb-4">
                <MapPin className="h-6 w-6 text-emerald-400" />
                <h3 className="text-xl font-semibold">Spain</h3>
              </div>
              <p className="text-slate-400 mb-4">
                Full coverage across all 50 provinces with same-day delivery in major cities.
              </p>
              <ul className="text-slate-300 space-y-2">
                <li>Madrid (HQ)</li>
                <li>Barcelona</li>
                <li>Valencia</li>
                <li>Seville</li>
                <li>Bilbao</li>
              </ul>
            </div>
            <div className="bg-slate-800 p-8 rounded-2xl">
              <div className="flex items-center gap-3 mb-4">
                <Globe className="h-6 w-6 text-emerald-400" />
                <h3 className="text-xl font-semibold">Europe</h3>
              </div>
              <p className="text-slate-400 mb-4">
                Express delivery to all EU countries with 2-3 day standard delivery.
              </p>
              <ul className="text-slate-300 space-y-2">
                <li>France</li>
                <li>Germany</li>
                <li>Italy</li>
                <li>Portugal</li>
                <li>UK & more</li>
              </ul>
            </div>
            <div className="bg-slate-800 p-8 rounded-2xl">
              <div className="flex items-center gap-3 mb-4">
                <Plane className="h-6 w-6 text-emerald-400" />
                <h3 className="text-xl font-semibold">Worldwide</h3>
              </div>
              <p className="text-slate-400 mb-4">
                Global shipping to over 200 countries with full tracking and customs support.
              </p>
              <ul className="text-slate-300 space-y-2">
                <li>North America</li>
                <li>South America</li>
                <li>Asia Pacific</li>
                <li>Middle East</li>
                <li>Africa</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
              What Our Clients Say
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Don't just take our word for it. Here's what businesses like yours have to say about Express Global.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.name}
                className="bg-slate-50 p-8 rounded-2xl border border-slate-100"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-slate-700 mb-6 leading-relaxed">
                  "{testimonial.content}"
                </p>
                <div className="flex items-center gap-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold text-slate-900">{testimonial.name}</p>
                    <p className="text-sm text-slate-600">{testimonial.company}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-emerald-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            Ready to Ship with Confidence?
          </h2>
          <p className="text-xl text-emerald-100 mb-8 max-w-2xl mx-auto">
            Get a free quote today and discover why thousands of businesses trust Express Global for their delivery needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/pricing"
              className="inline-flex items-center justify-center gap-2 bg-white text-emerald-600 px-8 py-4 rounded-lg font-semibold hover:bg-emerald-50 transition-colors"
            >
              Get a Free Quote
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 bg-emerald-700 text-white px-8 py-4 rounded-lg font-semibold hover:bg-emerald-800 transition-colors"
            >
              Contact Sales
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
