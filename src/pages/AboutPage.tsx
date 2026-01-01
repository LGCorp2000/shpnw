import { Link } from 'react-router-dom';
import {
  Target,
  Eye,
  Heart,
  Users,
  Award,
  Globe,
  Truck,
  Shield,
  Clock,
  ArrowRight,
} from 'lucide-react';

const values = [
  {
    icon: Shield,
    title: 'Reliability',
    description: 'We stand behind every delivery with guaranteed service and full accountability.',
  },
  {
    icon: Clock,
    title: 'Efficiency',
    description: 'Optimized routes and processes ensure your packages arrive on time, every time.',
  },
  {
    icon: Heart,
    title: 'Care',
    description: 'Every package is handled with the utmost care as if it were our own.',
  },
  {
    icon: Users,
    title: 'Partnership',
    description: 'We build lasting relationships with our clients based on trust and mutual success.',
  },
];

const milestones = [
  { year: '2009', title: 'Founded in Madrid', description: 'Started with a single office and 5 delivery vehicles.' },
  { year: '2012', title: 'National Expansion', description: 'Opened offices in Barcelona and Valencia.' },
  { year: '2015', title: 'International Launch', description: 'Began offering European shipping services.' },
  { year: '2018', title: 'Global Network', description: 'Established partnerships covering 200+ countries.' },
  { year: '2021', title: 'Tech Innovation', description: 'Launched advanced tracking and logistics platform.' },
  { year: '2024', title: '1 Million Deliveries', description: 'Celebrated our millionth successful delivery.' },
];

const certifications = [
  { name: 'ISO 9001:2015', description: 'Quality Management System' },
  { name: 'ISO 14001:2015', description: 'Environmental Management' },
  { name: 'AEO Certified', description: 'Authorized Economic Operator' },
  { name: 'IATA Member', description: 'Air Transport Association' },
];

const team = [
  {
    name: 'Alejandro Ruiz',
    role: 'CEO & Founder',
    image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
  },
  {
    name: 'Isabella Torres',
    role: 'Chief Operations Officer',
    image: 'https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
  },
  {
    name: 'Diego Fernandez',
    role: 'Head of Logistics',
    image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
  },
  {
    name: 'Sofia Navarro',
    role: 'Customer Success Director',
    image: 'https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
  },
];

export default function AboutPage() {
  return (
    <div>
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">
              About Express Global SL
            </h1>
            <p className="text-xl text-slate-300 leading-relaxed">
              For over 15 years, we've been connecting businesses and people through
              reliable, efficient delivery services. Our commitment to excellence has
              made us one of Spain's most trusted logistics partners.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <img
                src="https://images.pexels.com/photos/4391478/pexels-photo-4391478.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Our team at work"
                className="rounded-2xl shadow-xl"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">Our Story</h2>
              <div className="space-y-4 text-slate-600">
                <p>
                  Express Global SL was founded in 2009 by Alejandro Ruiz, a logistics
                  veteran with a vision to transform the delivery industry in Spain.
                  Starting with just five delivery vehicles and a small office in Madrid,
                  we've grown into a comprehensive logistics provider serving customers
                  across the globe.
                </p>
                <p>
                  Our growth has been driven by a simple philosophy: treat every package
                  as if it were our own. This commitment to care, combined with continuous
                  investment in technology and training, has earned us the trust of over
                  10,000 businesses and countless individual customers.
                </p>
                <p>
                  Today, with offices in major Spanish cities and a global network of
                  partners, we handle over 50,000 shipments monthly while maintaining
                  our founding values of reliability, efficiency, and exceptional service.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
              <div className="bg-emerald-100 w-14 h-14 rounded-xl flex items-center justify-center mb-6">
                <Target className="h-7 w-7 text-emerald-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Our Mission</h3>
              <p className="text-slate-600">
                To provide reliable, efficient, and sustainable delivery solutions
                that help businesses grow and individuals stay connected worldwide.
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
              <div className="bg-emerald-100 w-14 h-14 rounded-xl flex items-center justify-center mb-6">
                <Eye className="h-7 w-7 text-emerald-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Our Vision</h3>
              <p className="text-slate-600">
                To be Europe's most trusted logistics partner, known for innovation,
                reliability, and our commitment to customer success.
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
              <div className="bg-emerald-100 w-14 h-14 rounded-xl flex items-center justify-center mb-6">
                <Heart className="h-7 w-7 text-emerald-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Our Promise</h3>
              <p className="text-slate-600">
                Every package handled with care, every delivery on time, and every
                customer treated as our most important partner.
              </p>
            </div>
          </div>

          <h2 className="text-3xl font-bold text-slate-900 text-center mb-12">
            Our Core Values
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value) => (
              <div key={value.title} className="text-center">
                <div className="bg-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <value.icon className="h-8 w-8 text-emerald-600" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">{value.title}</h3>
                <p className="text-slate-600 text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-900 text-center mb-12">
            Our Journey
          </h2>
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-emerald-200 hidden md:block" />
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div
                  key={milestone.year}
                  className={`flex items-center gap-8 ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                    <div className="bg-slate-50 p-6 rounded-xl inline-block">
                      <span className="text-emerald-600 font-bold text-lg">{milestone.year}</span>
                      <h3 className="text-xl font-semibold text-slate-900">{milestone.title}</h3>
                      <p className="text-slate-600">{milestone.description}</p>
                    </div>
                  </div>
                  <div className="hidden md:flex w-4 h-4 bg-emerald-600 rounded-full relative z-10" />
                  <div className="flex-1" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">
            Leadership Team
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member) => (
              <div key={member.name} className="text-center">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-32 h-32 rounded-full mx-auto mb-4 object-cover border-4 border-emerald-500"
                />
                <h3 className="text-lg font-semibold">{member.name}</h3>
                <p className="text-slate-400">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-900 text-center mb-12">
            Certifications & Partnerships
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications.map((cert) => (
              <div
                key={cert.name}
                className="bg-slate-50 p-6 rounded-xl text-center border border-slate-200"
              >
                <Award className="h-12 w-12 text-emerald-600 mx-auto mb-4" />
                <h3 className="font-semibold text-slate-900">{cert.name}</h3>
                <p className="text-sm text-slate-600">{cert.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="flex items-center justify-center gap-2 mb-2">
                <Users className="h-6 w-6 text-emerald-600" />
                <span className="text-3xl font-bold text-slate-900">500+</span>
              </div>
              <p className="text-slate-600">Team Members</p>
            </div>
            <div>
              <div className="flex items-center justify-center gap-2 mb-2">
                <Truck className="h-6 w-6 text-emerald-600" />
                <span className="text-3xl font-bold text-slate-900">150+</span>
              </div>
              <p className="text-slate-600">Delivery Vehicles</p>
            </div>
            <div>
              <div className="flex items-center justify-center gap-2 mb-2">
                <Globe className="h-6 w-6 text-emerald-600" />
                <span className="text-3xl font-bold text-slate-900">200+</span>
              </div>
              <p className="text-slate-600">Countries Served</p>
            </div>
            <div>
              <div className="flex items-center justify-center gap-2 mb-2">
                <Award className="h-6 w-6 text-emerald-600" />
                <span className="text-3xl font-bold text-slate-900">15+</span>
              </div>
              <p className="text-slate-600">Years Experience</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-emerald-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">
            Ready to Partner with Us?
          </h2>
          <p className="text-xl text-emerald-100 mb-8">
            Join thousands of businesses who trust Express Global for their logistics needs.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-white text-emerald-600 px-8 py-4 rounded-lg font-semibold hover:bg-emerald-50 transition-colors"
          >
            Get in Touch
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
