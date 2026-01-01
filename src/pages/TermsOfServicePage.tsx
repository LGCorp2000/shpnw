import { FileText, Scale, Package, AlertTriangle, CreditCard, Clock } from 'lucide-react';

export default function TermsOfServicePage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="bg-emerald-500/20 p-3 rounded-xl">
              <FileText className="h-8 w-8 text-emerald-400" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">Terms of Service</h1>
          <p className="text-slate-400 text-center text-lg">
            Last updated: January 1, 2026
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 md:p-12">
          <div className="prose prose-slate max-w-none">
            <section className="mb-12">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-emerald-100 p-2 rounded-lg">
                  <Scale className="h-5 w-5 text-emerald-600" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900 m-0">1. Agreement to Terms</h2>
              </div>
              <p className="text-slate-600 leading-relaxed">
                These Terms of Service ("Terms") constitute a legally binding agreement between you and Express Global SL ("Company," "we," "us," or "our") governing your use of our shipping and logistics services, website, and related services.
              </p>
              <p className="text-slate-600 leading-relaxed">
                By accessing or using our services, you acknowledge that you have read, understood, and agree to be bound by these Terms. If you do not agree with any part of these Terms, you may not use our services.
              </p>
            </section>

            <section className="mb-12">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-emerald-100 p-2 rounded-lg">
                  <Package className="h-5 w-5 text-emerald-600" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900 m-0">2. Shipping Services</h2>
              </div>

              <h3 className="text-lg font-semibold text-slate-800 mt-6 mb-3">2.1 Service Description</h3>
              <p className="text-slate-600 leading-relaxed">
                Express Global SL provides domestic and international shipping, courier, and logistics services. Our services include package pickup, transportation, tracking, and delivery to destinations across Spain and worldwide.
              </p>

              <h3 className="text-lg font-semibold text-slate-800 mt-6 mb-3">2.2 Shipment Requirements</h3>
              <p className="text-slate-600 leading-relaxed">
                You agree to:
              </p>
              <ul className="text-slate-600 space-y-2">
                <li>Provide accurate and complete sender and recipient information</li>
                <li>Properly package all items to prevent damage during transit</li>
                <li>Declare the accurate contents and value of shipments</li>
                <li>Comply with all applicable laws and regulations regarding shipping</li>
                <li>Not ship any prohibited or restricted items</li>
              </ul>

              <h3 className="text-lg font-semibold text-slate-800 mt-6 mb-3">2.3 Prohibited Items</h3>
              <p className="text-slate-600 leading-relaxed">
                The following items are prohibited from shipping:
              </p>
              <ul className="text-slate-600 space-y-2">
                <li>Explosives, firearms, and ammunition</li>
                <li>Illegal drugs and controlled substances</li>
                <li>Hazardous materials without proper documentation</li>
                <li>Counterfeit goods and items infringing intellectual property</li>
                <li>Perishable goods without appropriate packaging</li>
                <li>Live animals (except with special arrangements)</li>
                <li>Currency, negotiable instruments, and precious metals</li>
                <li>Items prohibited by law in the origin or destination country</li>
              </ul>

              <h3 className="text-lg font-semibold text-slate-800 mt-6 mb-3">2.4 Delivery Times</h3>
              <p className="text-slate-600 leading-relaxed">
                Delivery times are estimates only and are not guaranteed unless explicitly stated in a service level agreement. Delivery times may be affected by factors beyond our control, including weather conditions, customs delays, incomplete address information, or recipient unavailability.
              </p>
            </section>

            <section className="mb-12">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-emerald-100 p-2 rounded-lg">
                  <CreditCard className="h-5 w-5 text-emerald-600" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900 m-0">3. Pricing and Payment</h2>
              </div>

              <h3 className="text-lg font-semibold text-slate-800 mt-6 mb-3">3.1 Pricing</h3>
              <p className="text-slate-600 leading-relaxed">
                Shipping rates are based on package dimensions, weight, origin, destination, and service type. Prices quoted are subject to verification and may be adjusted if actual shipment details differ from those provided. Additional charges may apply for remote areas, customs duties, taxes, and special handling.
              </p>

              <h3 className="text-lg font-semibold text-slate-800 mt-6 mb-3">3.2 Payment Terms</h3>
              <p className="text-slate-600 leading-relaxed">
                Payment is due at the time of booking unless otherwise agreed in writing. We accept major credit cards, bank transfers, and other payment methods as indicated on our website. All prices are in Euros unless otherwise specified.
              </p>

              <h3 className="text-lg font-semibold text-slate-800 mt-6 mb-3">3.3 Customs and Duties</h3>
              <p className="text-slate-600 leading-relaxed">
                For international shipments, the recipient is typically responsible for all customs duties, taxes, and fees imposed by the destination country. We are not responsible for delays caused by customs inspections or clearance procedures.
              </p>
            </section>

            <section className="mb-12">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-emerald-100 p-2 rounded-lg">
                  <AlertTriangle className="h-5 w-5 text-emerald-600" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900 m-0">4. Liability and Claims</h2>
              </div>

              <h3 className="text-lg font-semibold text-slate-800 mt-6 mb-3">4.1 Limitation of Liability</h3>
              <p className="text-slate-600 leading-relaxed">
                Our liability for loss or damage to shipments is limited to the declared value of the shipment or the maximum liability amount specified in applicable law, whichever is less. We are not liable for:
              </p>
              <ul className="text-slate-600 space-y-2">
                <li>Indirect, consequential, or special damages</li>
                <li>Loss of profits or business opportunities</li>
                <li>Damage caused by improper packaging by the sender</li>
                <li>Delays beyond our reasonable control</li>
                <li>Items prohibited from shipping</li>
                <li>Acts of God, war, terrorism, or civil unrest</li>
              </ul>

              <h3 className="text-lg font-semibold text-slate-800 mt-6 mb-3">4.2 Insurance</h3>
              <p className="text-slate-600 leading-relaxed">
                We recommend purchasing additional shipping insurance for valuable items. Insurance options are available at the time of booking and provide coverage beyond our standard liability limits.
              </p>

              <h3 className="text-lg font-semibold text-slate-800 mt-6 mb-3">4.3 Claims Procedure</h3>
              <p className="text-slate-600 leading-relaxed">
                Claims for loss or damage must be submitted in writing within 14 days of delivery (or expected delivery date for lost shipments). Claims must include proof of shipment, proof of value, and documentation of the damage or loss. We reserve the right to inspect damaged items before processing claims.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">5. User Accounts</h2>
              <p className="text-slate-600 leading-relaxed">
                If you create an account with us, you are responsible for:
              </p>
              <ul className="text-slate-600 space-y-2">
                <li>Maintaining the confidentiality of your account credentials</li>
                <li>All activities that occur under your account</li>
                <li>Notifying us immediately of any unauthorized use</li>
                <li>Ensuring all information provided is accurate and current</li>
              </ul>
              <p className="text-slate-600 leading-relaxed mt-4">
                We reserve the right to suspend or terminate accounts that violate these Terms or are used for fraudulent purposes.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">6. Intellectual Property</h2>
              <p className="text-slate-600 leading-relaxed">
                All content on our website, including text, graphics, logos, images, and software, is the property of Express Global SL or its licensors and is protected by intellectual property laws. You may not reproduce, distribute, modify, or create derivative works from any content without our prior written consent.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">7. Indemnification</h2>
              <p className="text-slate-600 leading-relaxed">
                You agree to indemnify and hold harmless Express Global SL, its officers, directors, employees, and agents from any claims, damages, losses, liabilities, and expenses (including legal fees) arising from your use of our services, violation of these Terms, or infringement of any third-party rights.
              </p>
            </section>

            <section className="mb-12">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-emerald-100 p-2 rounded-lg">
                  <Clock className="h-5 w-5 text-emerald-600" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900 m-0">8. Termination</h2>
              </div>
              <p className="text-slate-600 leading-relaxed">
                We may terminate or suspend your access to our services immediately, without prior notice, for any reason, including breach of these Terms. Upon termination, your right to use our services will cease immediately. Provisions of these Terms that by their nature should survive termination shall survive.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">9. Governing Law</h2>
              <p className="text-slate-600 leading-relaxed">
                These Terms shall be governed by and construed in accordance with the laws of Spain, without regard to its conflict of law provisions. Any disputes arising from these Terms or our services shall be subject to the exclusive jurisdiction of the courts of Madrid, Spain.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">10. Changes to Terms</h2>
              <p className="text-slate-600 leading-relaxed">
                We reserve the right to modify these Terms at any time. Changes will be effective immediately upon posting on our website. Your continued use of our services after any changes constitutes acceptance of the new Terms. We encourage you to review these Terms periodically.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">11. Contact Information</h2>
              <p className="text-slate-600 leading-relaxed">
                If you have any questions about these Terms, please contact us:
              </p>
              <div className="bg-slate-50 rounded-xl p-6 mt-4">
                <p className="text-slate-700 font-medium">Express Global SL</p>
                <p className="text-slate-600">Calle Gran Via, 45</p>
                <p className="text-slate-600">28013 Madrid, Spain</p>
                <p className="text-slate-600 mt-2">Email: legal@express-global.org</p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
