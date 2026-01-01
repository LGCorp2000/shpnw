import { Shield, Lock, Eye, Database, UserCheck, Mail } from 'lucide-react';

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="bg-emerald-500/20 p-3 rounded-xl">
              <Shield className="h-8 w-8 text-emerald-400" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">Privacy Policy</h1>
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
                  <Eye className="h-5 w-5 text-emerald-600" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900 m-0">1. Introduction</h2>
              </div>
              <p className="text-slate-600 leading-relaxed">
                Express Global SL ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our shipping and logistics services or visit our website.
              </p>
              <p className="text-slate-600 leading-relaxed">
                By using our services, you agree to the collection and use of information in accordance with this policy. We will not use or share your information with anyone except as described in this Privacy Policy.
              </p>
            </section>

            <section className="mb-12">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-emerald-100 p-2 rounded-lg">
                  <Database className="h-5 w-5 text-emerald-600" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900 m-0">2. Information We Collect</h2>
              </div>
              <h3 className="text-lg font-semibold text-slate-800 mt-6 mb-3">Personal Information</h3>
              <p className="text-slate-600 leading-relaxed">
                We may collect personally identifiable information that you voluntarily provide to us when you:
              </p>
              <ul className="text-slate-600 space-y-2">
                <li>Register for our services or create an account</li>
                <li>Request a shipping quote or place an order</li>
                <li>Subscribe to our newsletter</li>
                <li>Contact us through our website or customer service</li>
                <li>Track a shipment using our tracking system</li>
              </ul>
              <p className="text-slate-600 leading-relaxed mt-4">
                This information may include your name, email address, phone number, postal address, and payment information.
              </p>

              <h3 className="text-lg font-semibold text-slate-800 mt-6 mb-3">Shipment Information</h3>
              <p className="text-slate-600 leading-relaxed">
                When you use our shipping services, we collect information about the sender and recipient, package details, delivery addresses, and tracking information necessary to fulfill your shipment.
              </p>

              <h3 className="text-lg font-semibold text-slate-800 mt-6 mb-3">Automatically Collected Information</h3>
              <p className="text-slate-600 leading-relaxed">
                When you visit our website, we may automatically collect certain information about your device, including your IP address, browser type, operating system, referring URLs, and information about how you interact with our website.
              </p>
            </section>

            <section className="mb-12">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-emerald-100 p-2 rounded-lg">
                  <UserCheck className="h-5 w-5 text-emerald-600" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900 m-0">3. How We Use Your Information</h2>
              </div>
              <p className="text-slate-600 leading-relaxed">
                We use the information we collect in various ways, including to:
              </p>
              <ul className="text-slate-600 space-y-2">
                <li>Process and fulfill your shipping orders</li>
                <li>Send you shipment tracking updates and notifications</li>
                <li>Respond to your inquiries and provide customer support</li>
                <li>Send you marketing communications (with your consent)</li>
                <li>Improve our website and services</li>
                <li>Comply with legal obligations</li>
                <li>Prevent fraud and enhance security</li>
              </ul>
            </section>

            <section className="mb-12">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-emerald-100 p-2 rounded-lg">
                  <Lock className="h-5 w-5 text-emerald-600" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900 m-0">4. Data Security</h2>
              </div>
              <p className="text-slate-600 leading-relaxed">
                We implement appropriate technical and organizational security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. These measures include:
              </p>
              <ul className="text-slate-600 space-y-2">
                <li>Encryption of data in transit and at rest</li>
                <li>Secure servers and data centers</li>
                <li>Regular security assessments and updates</li>
                <li>Access controls and authentication mechanisms</li>
                <li>Employee training on data protection</li>
              </ul>
              <p className="text-slate-600 leading-relaxed mt-4">
                While we strive to protect your personal information, no method of transmission over the Internet or electronic storage is 100% secure. We cannot guarantee absolute security.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">5. Data Sharing and Disclosure</h2>
              <p className="text-slate-600 leading-relaxed">
                We may share your information in the following circumstances:
              </p>
              <ul className="text-slate-600 space-y-2">
                <li><strong>Service Providers:</strong> With third-party service providers who assist us in operating our business, such as payment processors and delivery partners</li>
                <li><strong>Legal Requirements:</strong> When required by law or to respond to legal process</li>
                <li><strong>Business Transfers:</strong> In connection with a merger, acquisition, or sale of assets</li>
                <li><strong>With Your Consent:</strong> When you have given us explicit permission to share your information</li>
              </ul>
              <p className="text-slate-600 leading-relaxed mt-4">
                We do not sell your personal information to third parties.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">6. Your Rights</h2>
              <p className="text-slate-600 leading-relaxed">
                Under applicable data protection laws, including the GDPR for EU residents, you have the following rights:
              </p>
              <ul className="text-slate-600 space-y-2">
                <li><strong>Access:</strong> Request access to your personal data</li>
                <li><strong>Rectification:</strong> Request correction of inaccurate data</li>
                <li><strong>Erasure:</strong> Request deletion of your personal data</li>
                <li><strong>Restriction:</strong> Request restriction of processing</li>
                <li><strong>Portability:</strong> Request transfer of your data to another service</li>
                <li><strong>Objection:</strong> Object to processing of your personal data</li>
                <li><strong>Withdraw Consent:</strong> Withdraw consent at any time where we rely on consent</li>
              </ul>
              <p className="text-slate-600 leading-relaxed mt-4">
                To exercise any of these rights, please contact us using the information provided below.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">7. Data Retention</h2>
              <p className="text-slate-600 leading-relaxed">
                We retain your personal information for as long as necessary to fulfill the purposes for which it was collected, including to satisfy legal, accounting, or reporting requirements. The retention period may vary depending on the context and our legal obligations.
              </p>
              <p className="text-slate-600 leading-relaxed">
                Shipment records are typically retained for 7 years for legal and business purposes. You may request deletion of your data at any time, subject to our legal retention obligations.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">8. International Transfers</h2>
              <p className="text-slate-600 leading-relaxed">
                As an international shipping company, we may transfer your information to countries outside of Spain and the European Economic Area (EEA). When we do so, we ensure appropriate safeguards are in place to protect your information in compliance with applicable data protection laws.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">9. Changes to This Policy</h2>
              <p className="text-slate-600 leading-relaxed">
                We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last updated" date. We encourage you to review this Privacy Policy periodically for any changes.
              </p>
            </section>

            <section>
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-emerald-100 p-2 rounded-lg">
                  <Mail className="h-5 w-5 text-emerald-600" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900 m-0">10. Contact Us</h2>
              </div>
              <p className="text-slate-600 leading-relaxed">
                If you have any questions about this Privacy Policy or our data practices, please contact us:
              </p>
              <div className="bg-slate-50 rounded-xl p-6 mt-4">
                <p className="text-slate-700 font-medium">Express Global SL</p>
                <p className="text-slate-600">Calle Gran Via, 45</p>
                <p className="text-slate-600">28013 Madrid, Spain</p>
                <p className="text-slate-600 mt-2">Email: privacy@express-global.org</p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
