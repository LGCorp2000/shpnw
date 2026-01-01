import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ChevronUp, Search, ArrowRight } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

const faqs: FAQItem[] = [
  {
    category: 'Shipping & Delivery',
    question: 'How long does domestic delivery take?',
    answer:
      'Standard domestic delivery within Spain takes 48-72 hours. Express delivery is available with next-day or same-day options in major cities including Madrid, Barcelona, and Valencia.',
  },
  {
    category: 'Shipping & Delivery',
    question: 'Do you deliver on weekends?',
    answer:
      'Saturday delivery is available for an additional fee in most urban areas. Sunday delivery is currently not available. For urgent weekend deliveries, please contact our customer service team.',
  },
  {
    category: 'Shipping & Delivery',
    question: 'What happens if I miss a delivery?',
    answer:
      'If you miss a delivery, our driver will leave a notification card with instructions. We typically make two additional delivery attempts. You can also arrange redelivery, pickup from a local depot, or have the package delivered to a neighbor through our tracking portal.',
  },
  {
    category: 'Shipping & Delivery',
    question: 'Can I schedule a specific delivery time?',
    answer:
      'Yes, you can select a delivery time window during checkout or through our tracking portal. We offer morning (8:00-12:00), afternoon (12:00-18:00), and evening (18:00-21:00) windows for an additional fee.',
  },
  {
    category: 'Pricing & Payment',
    question: 'How is the shipping price calculated?',
    answer:
      'Shipping prices are calculated based on package weight, dimensions (volumetric weight), destination, and selected service level. We use the greater of actual weight and volumetric weight to determine the final price.',
  },
  {
    category: 'Pricing & Payment',
    question: 'Do you offer business discounts?',
    answer:
      'Yes, we offer volume discounts for businesses shipping more than 50 packages per month. Discounts range from 10% to 40% depending on volume. Contact our sales team for a custom quote.',
  },
  {
    category: 'Pricing & Payment',
    question: 'What payment methods do you accept?',
    answer:
      'We accept all major credit and debit cards (Visa, Mastercard, American Express), PayPal, bank transfers, and for business accounts, invoice payment with 30-day terms.',
  },
  {
    category: 'International Shipping',
    question: 'Which countries do you ship to?',
    answer:
      'We ship to over 200 countries worldwide. Delivery times and prices vary by destination. EU countries typically receive packages within 3-5 business days, while other international destinations may take 5-10 business days.',
  },
  {
    category: 'International Shipping',
    question: 'Do you handle customs clearance?',
    answer:
      'Yes, all international shipments include customs clearance support. We prepare all necessary documentation and work with customs authorities to ensure smooth delivery. For shipments outside the EU, recipients may be responsible for import duties and taxes.',
  },
  {
    category: 'International Shipping',
    question: 'Are there any prohibited items for international shipping?',
    answer:
      'Yes, certain items cannot be shipped internationally including hazardous materials, perishable goods (without temperature-controlled service), weapons, illegal substances, and items prohibited by the destination country. Please check our full prohibited items list or contact us for specific questions.',
  },
  {
    category: 'Tracking & Support',
    question: 'How do I track my package?',
    answer:
      'You can track your package using the tracking number provided in your confirmation email. Enter this number on our Track & Trace page, or use the link in your email notifications. You\'ll see real-time updates including pickup, transit, and delivery status.',
  },
  {
    category: 'Tracking & Support',
    question: 'My tracking hasn\'t updated in several days. What should I do?',
    answer:
      'If your tracking hasn\'t updated for more than 48 hours (domestic) or 5 days (international), please contact our customer service team. Delays can occur due to customs processing, weather conditions, or high volume periods. We\'ll investigate and provide an update.',
  },
  {
    category: 'Tracking & Support',
    question: 'How do I file a claim for a lost or damaged package?',
    answer:
      'Claims for lost or damaged packages must be filed within 30 days of the expected delivery date. Contact our customer service team with your tracking number, photos of any damage, and the original item value. We\'ll investigate and process eligible claims within 10 business days.',
  },
  {
    category: 'Insurance & Security',
    question: 'Are my packages insured?',
    answer:
      'All shipments include basic coverage up to €100. Additional insurance is available for valuable items, covering up to €50,000. We recommend insurance for items valued over €100. Insurance can be added during the booking process.',
  },
  {
    category: 'Insurance & Security',
    question: 'How secure are my shipments?',
    answer:
      'All packages are handled according to strict security protocols. We offer signature confirmation, photo proof of delivery, and GPS tracking for all shipments. For high-value items, we provide secure handling with chain of custody documentation.',
  },
];

const categories = ['All', ...Array.from(new Set(faqs.map((faq) => faq.category)))];

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredFaqs = faqs.filter((faq) => {
    const matchesCategory =
      selectedCategory === 'All' || faq.category === selectedCategory;
    const matchesSearch =
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div>
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">
              Frequently Asked Questions
            </h1>
            <p className="text-xl text-slate-300 leading-relaxed">
              Find answers to common questions about our shipping services, pricing,
              and policies. Can't find what you're looking for? Contact our support team.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 bg-white border-b border-slate-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative mb-6">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for answers..."
              className="w-full pl-12 pr-4 py-4 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-lg"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  selectedCategory === category
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredFaqs.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-slate-600 mb-4">
                No results found for "{searchQuery}"
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                }}
                className="text-emerald-600 font-medium hover:text-emerald-700"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredFaqs.map((faq, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl border border-slate-200 overflow-hidden"
                >
                  <button
                    onClick={() => setOpenIndex(openIndex === index ? null : index)}
                    className="w-full flex items-start justify-between p-6 text-left"
                  >
                    <div className="pr-4">
                      <span className="text-xs font-medium text-emerald-600 uppercase tracking-wider">
                        {faq.category}
                      </span>
                      <h3 className="text-lg font-semibold text-slate-900 mt-1">
                        {faq.question}
                      </h3>
                    </div>
                    <div className="flex-shrink-0 mt-1">
                      {openIndex === index ? (
                        <ChevronUp className="h-5 w-5 text-emerald-600" />
                      ) : (
                        <ChevronDown className="h-5 w-5 text-slate-400" />
                      )}
                    </div>
                  </button>
                  {openIndex === index && (
                    <div className="px-6 pb-6">
                      <p className="text-slate-600 leading-relaxed">{faq.answer}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">
            Still Have Questions?
          </h2>
          <p className="text-slate-600 mb-8">
            Our customer support team is available Monday to Friday, 8:00 AM - 8:00 PM.
          </p>
          <div className="flex justify-center">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-lg font-semibold transition-colors"
            >
              Contact Support
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
