import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Package,
  Truck,
  Globe,
  Plane,
  CheckCircle,
  ArrowRight,
  Calculator,
  Info,
} from 'lucide-react';
import { submitQuoteRequest, type QuoteRequest } from '../lib/supabase';

const pricingTiers = [
  {
    name: 'Standard Domestic',
    icon: Truck,
    price: '4.99',
    unit: 'from',
    description: 'Reliable delivery across Spain within 48-72 hours',
    features: [
      'Delivery in 48-72 hours',
      'Coverage all 50 provinces',
      'Real-time tracking',
      'Up to 30kg per package',
      'Email notifications',
    ],
    popular: false,
  },
  {
    name: 'Express Domestic',
    icon: Plane,
    price: '9.99',
    unit: 'from',
    description: 'Next-day delivery for urgent shipments within Spain',
    features: [
      'Next-day delivery',
      'Same-day in major cities',
      'Priority handling',
      'Up to 30kg per package',
      'SMS & email notifications',
      'Signature confirmation',
    ],
    popular: true,
  },
  {
    name: 'International',
    icon: Globe,
    price: '12.99',
    unit: 'from',
    description: 'Worldwide shipping with full customs support',
    features: [
      'Delivery to 200+ countries',
      '3-10 business days',
      'Customs clearance included',
      'Full tracking',
      'Insurance up to €5,000',
      'Duty calculation',
    ],
    popular: false,
  },
];

const countries = [
  'Spain', 'France', 'Germany', 'Italy', 'Portugal', 'United Kingdom',
  'Netherlands', 'Belgium', 'Switzerland', 'Austria', 'Poland', 'Sweden',
  'United States', 'Canada', 'Mexico', 'Brazil', 'Argentina', 'China',
  'Japan', 'Australia', 'Other',
];

export default function PricingPage() {
  const [formData, setFormData] = useState<Omit<QuoteRequest, 'phone'> & { company: string }>({
    name: '',
    email: '',
    company: '',
    origin_city: '',
    origin_country: 'Spain',
    destination_city: '',
    destination_country: '',
    package_weight: 0,
    package_dimensions: '',
    service_type: 'standard',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      await submitQuoteRequest({
        name: formData.name,
        email: formData.email,
        phone: '',
        company: formData.company || undefined,
        origin_city: formData.origin_city,
        origin_country: formData.origin_country,
        destination_city: formData.destination_city,
        destination_country: formData.destination_country,
        package_weight: formData.package_weight,
        package_dimensions: formData.package_dimensions || undefined,
        service_type: formData.service_type,
        message: formData.message || undefined,
      });
      setStatus('success');
    } catch (error) {
      setStatus('error');
      setErrorMessage(error instanceof Error ? error.message : 'Failed to submit request');
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'number' ? parseFloat(value) || 0 : value,
    }));
  };

  return (
    <div>
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">
              Pricing & Quote Request
            </h1>
            <p className="text-xl text-slate-300 leading-relaxed">
              Transparent pricing with no hidden fees. Get a custom quote for your
              specific shipping needs in minutes.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              Standard Pricing
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Starting prices for common shipping scenarios. Final price depends on
              exact weight, dimensions, and destination.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {pricingTiers.map((tier) => (
              <div
                key={tier.name}
                className={`relative rounded-2xl p-8 ${
                  tier.popular
                    ? 'bg-emerald-600 text-white ring-4 ring-emerald-600 ring-opacity-50'
                    : 'bg-white border border-slate-200'
                }`}
              >
                {tier.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-amber-400 text-amber-900 text-sm font-semibold px-4 py-1 rounded-full">
                      Most Popular
                    </span>
                  </div>
                )}
                <div
                  className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 ${
                    tier.popular ? 'bg-white/20' : 'bg-emerald-100'
                  }`}
                >
                  <tier.icon
                    className={`h-7 w-7 ${
                      tier.popular ? 'text-white' : 'text-emerald-600'
                    }`}
                  />
                </div>
                <h3
                  className={`text-xl font-semibold mb-2 ${
                    tier.popular ? 'text-white' : 'text-slate-900'
                  }`}
                >
                  {tier.name}
                </h3>
                <p
                  className={`text-sm mb-4 ${
                    tier.popular ? 'text-emerald-100' : 'text-slate-600'
                  }`}
                >
                  {tier.description}
                </p>
                <div className="mb-6">
                  <span
                    className={`text-sm ${tier.popular ? 'text-emerald-200' : 'text-slate-500'}`}
                  >
                    {tier.unit}
                  </span>
                  <span
                    className={`text-4xl font-bold ${
                      tier.popular ? 'text-white' : 'text-slate-900'
                    }`}
                  >
                    €{tier.price}
                  </span>
                </div>
                <ul className="space-y-3 mb-8">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <CheckCircle
                        className={`h-5 w-5 mt-0.5 flex-shrink-0 ${
                          tier.popular ? 'text-emerald-200' : 'text-emerald-600'
                        }`}
                      />
                      <span
                        className={tier.popular ? 'text-emerald-50' : 'text-slate-700'}
                      >
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
                <a
                  href="#quote-form"
                  className={`block w-full text-center py-3 rounded-lg font-semibold transition-colors ${
                    tier.popular
                      ? 'bg-white text-emerald-600 hover:bg-emerald-50'
                      : 'bg-emerald-600 text-white hover:bg-emerald-700'
                  }`}
                >
                  Get a Quote
                </a>
              </div>
            ))}
          </div>

          <div className="bg-slate-50 rounded-xl p-6 flex items-start gap-4">
            <Info className="h-6 w-6 text-emerald-600 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="font-semibold text-slate-900 mb-1">Business Accounts</h4>
              <p className="text-slate-600">
                For businesses shipping more than 50 packages per month, we offer custom
                pricing with volume discounts up to 40% off.{' '}
                <Link to="/contact" className="text-emerald-600 hover:text-emerald-700 font-medium">
                  Contact our sales team
                </Link>{' '}
                to learn more.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="quote-form" className="py-20 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-100 rounded-full mb-4">
              <Calculator className="h-8 w-8 text-emerald-600" />
            </div>
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              Request a Custom Quote
            </h2>
            <p className="text-lg text-slate-600">
              Fill out the form below and we'll provide a detailed quote within 2 hours
              during business hours.
            </p>
          </div>

          {status === 'success' ? (
            <div className="bg-white rounded-2xl shadow-sm p-12 text-center">
              <CheckCircle className="h-20 w-20 text-emerald-600 mx-auto mb-6" />
              <h3 className="text-2xl font-bold text-slate-900 mb-4">
                Quote Request Received!
              </h3>
              <p className="text-slate-600 mb-8 max-w-md mx-auto">
                Thank you for your interest in Express Global. Our team will review your
                request and send you a detailed quote within 2 hours during business hours.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => {
                    setStatus('idle');
                    setFormData({
                      name: '',
                      email: '',
                      company: '',
                      origin_city: '',
                      origin_country: 'Spain',
                      destination_city: '',
                      destination_country: '',
                      package_weight: 0,
                      package_dimensions: '',
                      service_type: 'standard',
                      message: '',
                    });
                  }}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
                >
                  Request Another Quote
                </button>
                <Link
                  to="/services"
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-6 py-3 rounded-lg font-semibold transition-colors"
                >
                  Explore Our Services
                </Link>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-2xl shadow-sm p-8 space-y-8"
            >
              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
                  <span className="bg-emerald-100 text-emerald-600 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold">
                    1
                  </span>
                  Contact Information
                </h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                      placeholder="john@example.com"
                    />
                  </div>
                  <div>
                    <label htmlFor="company" className="block text-sm font-medium text-slate-700 mb-2">
                      Company Name
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                      placeholder="Your Company (optional)"
                    />
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
                  <span className="bg-emerald-100 text-emerald-600 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold">
                    2
                  </span>
                  Shipping Details
                </h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="origin_city" className="block text-sm font-medium text-slate-700 mb-2">
                      Origin City *
                    </label>
                    <input
                      type="text"
                      id="origin_city"
                      name="origin_city"
                      value={formData.origin_city}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                      placeholder="Madrid"
                    />
                  </div>
                  <div>
                    <label htmlFor="origin_country" className="block text-sm font-medium text-slate-700 mb-2">
                      Origin Country *
                    </label>
                    <select
                      id="origin_country"
                      name="origin_country"
                      value={formData.origin_country}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                    >
                      {countries.map((country) => (
                        <option key={country} value={country}>
                          {country}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="destination_city" className="block text-sm font-medium text-slate-700 mb-2">
                      Destination City *
                    </label>
                    <input
                      type="text"
                      id="destination_city"
                      name="destination_city"
                      value={formData.destination_city}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                      placeholder="Barcelona"
                    />
                  </div>
                  <div>
                    <label htmlFor="destination_country" className="block text-sm font-medium text-slate-700 mb-2">
                      Destination Country *
                    </label>
                    <select
                      id="destination_country"
                      name="destination_country"
                      value={formData.destination_country}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                    >
                      <option value="">Select country</option>
                      {countries.map((country) => (
                        <option key={country} value={country}>
                          {country}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
                  <span className="bg-emerald-100 text-emerald-600 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold">
                    3
                  </span>
                  Package Information
                </h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="package_weight" className="block text-sm font-medium text-slate-700 mb-2">
                      Weight (kg) *
                    </label>
                    <input
                      type="number"
                      id="package_weight"
                      name="package_weight"
                      value={formData.package_weight || ''}
                      onChange={handleChange}
                      required
                      min="0.1"
                      step="0.1"
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                      placeholder="5"
                    />
                  </div>
                  <div>
                    <label htmlFor="package_dimensions" className="block text-sm font-medium text-slate-700 mb-2">
                      Dimensions (L x W x H cm)
                    </label>
                    <input
                      type="text"
                      id="package_dimensions"
                      name="package_dimensions"
                      value={formData.package_dimensions}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                      placeholder="30 x 20 x 15"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="service_type" className="block text-sm font-medium text-slate-700 mb-2">
                      Service Type *
                    </label>
                    <div className="grid sm:grid-cols-4 gap-3">
                      {[
                        { value: 'standard', label: 'Standard', icon: Truck },
                        { value: 'express', label: 'Express', icon: Plane },
                        { value: 'domestic', label: 'Domestic Only', icon: Package },
                        { value: 'international', label: 'International', icon: Globe },
                      ].map((option) => (
                        <label
                          key={option.value}
                          className={`flex items-center gap-2 p-3 border rounded-lg cursor-pointer transition-colors ${
                            formData.service_type === option.value
                              ? 'border-emerald-500 bg-emerald-50'
                              : 'border-slate-200 hover:border-slate-300'
                          }`}
                        >
                          <input
                            type="radio"
                            name="service_type"
                            value={option.value}
                            checked={formData.service_type === option.value}
                            onChange={handleChange}
                            className="hidden"
                          />
                          <option.icon
                            className={`h-5 w-5 ${
                              formData.service_type === option.value
                                ? 'text-emerald-600'
                                : 'text-slate-400'
                            }`}
                          />
                          <span
                            className={`text-sm font-medium ${
                              formData.service_type === option.value
                                ? 'text-emerald-700'
                                : 'text-slate-600'
                            }`}
                          >
                            {option.label}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-2">
                  Additional Information
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent resize-none"
                  placeholder="Any special requirements or questions..."
                />
              </div>

              {status === 'error' && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                  {errorMessage}
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'loading'}
                className="w-full inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-lg font-semibold transition-colors disabled:opacity-50"
              >
                {status === 'loading' ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    Request Quote
                    <ArrowRight className="h-5 w-5" />
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
