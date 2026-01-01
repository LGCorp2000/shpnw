import { Link } from 'react-router-dom';
import {
  Truck,
  Globe,
  Plane,
  Package,
  Clock,
  Shield,
  Thermometer,
  Building2,
  CheckCircle,
  ArrowRight,
  Zap,
  MapPin,
} from 'lucide-react';

const services = [
  {
    id: 'domestic',
    icon: Truck,
    title: 'Domestic Delivery',
    subtitle: 'Fast & Reliable Across Spain',
    description:
      'Our domestic delivery service covers all of Spain with flexible options to suit your needs. From same-day delivery in major cities to scheduled deliveries across all 50 provinces.',
    features: [
      'Same-day delivery in Madrid, Barcelona, Valencia',
      'Next-day delivery nationwide',
      'Scheduled delivery windows',
      'Real-time GPS tracking',
      'Signature confirmation',
      'Weekend delivery options',
    ],
    pricing: 'From €4.99',
    deliveryTime: '24-48 hours',
    image: 'https://images.pexels.com/photos/4246120/pexels-photo-4246120.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    id: 'international',
    icon: Globe,
    title: 'International Shipping',
    subtitle: 'Worldwide Coverage',
    description:
      'Ship to over 200 countries with our comprehensive international shipping service. Full customs support, tracking, and insurance included.',
    features: [
      'Coverage in 200+ countries',
      'Door-to-door delivery',
      'Customs clearance support',
      'Full tracking visibility',
      'Insurance up to €50,000',
      'Multiple speed options',
    ],
    pricing: 'From €12.99',
    deliveryTime: '3-10 days',
    image: 'https://images.pexels.com/photos/1427107/pexels-photo-1427107.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    id: 'express',
    icon: Plane,
    title: 'Express Service',
    subtitle: 'When Time is Critical',
    description:
      'For urgent shipments that cannot wait. Our express service guarantees the fastest possible delivery with priority handling at every step.',
    features: [
      'Same-day delivery available',
      'Guaranteed delivery times',
      'Priority handling',
      'Direct routing',
      '24/7 customer support',
      'Proactive notifications',
    ],
    pricing: 'From €14.99',
    deliveryTime: 'Same day - 24 hours',
    image: 'https://images.pexels.com/photos/4483610/pexels-photo-4483610.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    id: 'business',
    icon: Building2,
    title: 'Business Solutions',
    subtitle: 'Tailored for Your Company',
    description:
      'Custom logistics solutions designed for businesses of all sizes. From e-commerce fulfillment to supply chain management, we scale with your needs.',
    features: [
      'Volume discounts',
      'Dedicated account manager',
      'API integration',
      'Custom reporting',
      'Inventory management',
      'Returns handling',
    ],
    pricing: 'Custom pricing',
    deliveryTime: 'Varies by service',
    image: 'https://images.pexels.com/photos/4391486/pexels-photo-4391486.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
];

const specializedServices = [
  {
    icon: Thermometer,
    title: 'Temperature-Controlled',
    description: 'Refrigerated transport for perishables, pharmaceuticals, and temperature-sensitive goods.',
  },
  {
    icon: Shield,
    title: 'High-Value Shipping',
    description: 'Secure transport for valuable items with enhanced insurance and handling protocols.',
  },
  {
    icon: Package,
    title: 'Fragile Items',
    description: 'Specialized packaging and handling for delicate merchandise and artwork.',
  },
  {
    icon: Zap,
    title: 'On-Demand Delivery',
    description: 'Instant pickup and delivery for time-critical documents and packages.',
  },
];

export default function ServicesPage() {
  return (
    <div>
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">Our Services</h1>
            <p className="text-xl text-slate-300 leading-relaxed">
              Comprehensive delivery solutions for every need. From local packages
              to international freight, we have the expertise and network to deliver.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {services.map((service, index) => (
              <div
                key={service.id}
                id={service.id}
                className={`grid lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="bg-emerald-100 p-3 rounded-xl">
                      <service.icon className="h-6 w-6 text-emerald-600" />
                    </div>
                    <span className="text-emerald-600 font-medium">{service.subtitle}</span>
                  </div>
                  <h2 className="text-3xl font-bold text-slate-900 mb-4">
                    {service.title}
                  </h2>
                  <p className="text-lg text-slate-600 mb-6">{service.description}</p>

                  <div className="grid sm:grid-cols-2 gap-3 mb-8">
                    {service.features.map((feature) => (
                      <div key={feature} className="flex items-start gap-2">
                        <CheckCircle className="h-5 w-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                        <span className="text-slate-700">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-6 mb-6">
                    <div className="flex items-center gap-2">
                      <Clock className="h-5 w-5 text-slate-400" />
                      <span className="text-slate-600">{service.deliveryTime}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-2xl font-bold text-emerald-600">
                        {service.pricing}
                      </span>
                    </div>
                  </div>

                  <Link
                    to="/pricing"
                    className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
                  >
                    Get a Quote
                    <ArrowRight className="h-5 w-5" />
                  </Link>
                </div>
                <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                  <img
                    src={service.image}
                    alt={service.title}
                    className="rounded-2xl shadow-xl w-full"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              Specialized Services
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Beyond standard delivery, we offer specialized solutions for unique shipping requirements.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {specializedServices.map((service) => (
              <div
                key={service.title}
                className="bg-white p-6 rounded-xl border border-slate-200 hover:shadow-lg transition-shadow"
              >
                <div className="bg-emerald-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <service.icon className="h-6 w-6 text-emerald-600" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">
                  {service.title}
                </h3>
                <p className="text-slate-600 text-sm">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">
                How It Works
              </h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="bg-emerald-600 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold flex-shrink-0">
                    1
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-1">Request a Quote</h3>
                    <p className="text-slate-600">
                      Fill out our quick quote form with your shipment details. We'll provide
                      transparent pricing within minutes.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="bg-emerald-600 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold flex-shrink-0">
                    2
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-1">Schedule Pickup</h3>
                    <p className="text-slate-600">
                      Choose a convenient pickup time and location. We offer flexible
                      scheduling including same-day pickup.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="bg-emerald-600 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold flex-shrink-0">
                    3
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-1">Track Your Shipment</h3>
                    <p className="text-slate-600">
                      Monitor your package in real-time with our advanced tracking system.
                      Receive notifications at every milestone.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="bg-emerald-600 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold flex-shrink-0">
                    4
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-1">Delivery Confirmation</h3>
                    <p className="text-slate-600">
                      Receive instant confirmation when your package is delivered, complete
                      with signature and photo proof.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-slate-900 text-white p-8 rounded-2xl">
              <h3 className="text-xl font-semibold mb-6">Service Coverage</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-emerald-400 mt-1" />
                  <div>
                    <p className="font-medium">Spain (Nationwide)</p>
                    <p className="text-slate-400 text-sm">All 50 provinces with same-day options in major cities</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-emerald-400 mt-1" />
                  <div>
                    <p className="font-medium">European Union</p>
                    <p className="text-slate-400 text-sm">Express delivery to all 27 member states</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-emerald-400 mt-1" />
                  <div>
                    <p className="font-medium">Worldwide</p>
                    <p className="text-slate-400 text-sm">International shipping to 200+ countries</p>
                  </div>
                </div>
              </div>
              <div className="mt-8 pt-6 border-t border-slate-700">
                <p className="text-slate-400 text-sm mb-4">
                  Not sure which service is right for you?
                </p>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 text-emerald-400 font-medium hover:text-emerald-300"
                >
                  Talk to our experts
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-emerald-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">
            Ready to Ship?
          </h2>
          <p className="text-xl text-emerald-100 mb-8">
            Get a free quote in minutes and experience the Express Global difference.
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
