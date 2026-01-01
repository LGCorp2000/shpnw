import { Cookie, Settings, BarChart3, Target, Shield, ToggleRight } from 'lucide-react';

export default function CookiePolicyPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="bg-emerald-500/20 p-3 rounded-xl">
              <Cookie className="h-8 w-8 text-emerald-400" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">Cookie Policy</h1>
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
                  <Cookie className="h-5 w-5 text-emerald-600" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900 m-0">1. What Are Cookies?</h2>
              </div>
              <p className="text-slate-600 leading-relaxed">
                Cookies are small text files that are placed on your computer or mobile device when you visit a website. They are widely used to make websites work more efficiently, provide a better user experience, and give website owners information about how their site is being used.
              </p>
              <p className="text-slate-600 leading-relaxed">
                Cookies can be "persistent" or "session" cookies. Persistent cookies remain on your device for a set period or until you delete them, while session cookies are deleted when you close your browser.
              </p>
            </section>

            <section className="mb-12">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-emerald-100 p-2 rounded-lg">
                  <Settings className="h-5 w-5 text-emerald-600" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900 m-0">2. How We Use Cookies</h2>
              </div>
              <p className="text-slate-600 leading-relaxed">
                Express Global SL uses cookies and similar technologies on our website for several purposes:
              </p>
              <ul className="text-slate-600 space-y-2">
                <li>To ensure our website functions properly</li>
                <li>To remember your preferences and settings</li>
                <li>To improve the performance and security of our website</li>
                <li>To analyze how visitors use our website</li>
                <li>To provide relevant content and information</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">3. Types of Cookies We Use</h2>

              <div className="bg-slate-50 rounded-xl p-6 mb-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="bg-emerald-100 p-2 rounded-lg">
                    <Shield className="h-5 w-5 text-emerald-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-800 m-0">Essential Cookies</h3>
                </div>
                <p className="text-slate-600 leading-relaxed mb-3">
                  These cookies are necessary for the website to function and cannot be switched off. They are usually only set in response to actions made by you, such as setting your privacy preferences, logging in, or filling in forms.
                </p>
                <div className="overflow-x-auto">
                  <table className="min-w-full text-sm">
                    <thead>
                      <tr className="border-b border-slate-200">
                        <th className="text-left py-2 pr-4 font-semibold text-slate-700">Cookie Name</th>
                        <th className="text-left py-2 pr-4 font-semibold text-slate-700">Purpose</th>
                        <th className="text-left py-2 font-semibold text-slate-700">Duration</th>
                      </tr>
                    </thead>
                    <tbody className="text-slate-600">
                      <tr className="border-b border-slate-100">
                        <td className="py-2 pr-4 font-mono text-xs">session_id</td>
                        <td className="py-2 pr-4">Maintains user session state</td>
                        <td className="py-2">Session</td>
                      </tr>
                      <tr className="border-b border-slate-100">
                        <td className="py-2 pr-4 font-mono text-xs">auth_token</td>
                        <td className="py-2 pr-4">Authentication for logged-in users</td>
                        <td className="py-2">7 days</td>
                      </tr>
                      <tr>
                        <td className="py-2 pr-4 font-mono text-xs">cookie_consent</td>
                        <td className="py-2 pr-4">Stores your cookie preferences</td>
                        <td className="py-2">1 year</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="bg-slate-50 rounded-xl p-6 mb-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="bg-emerald-100 p-2 rounded-lg">
                    <BarChart3 className="h-5 w-5 text-emerald-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-800 m-0">Analytics Cookies</h3>
                </div>
                <p className="text-slate-600 leading-relaxed mb-3">
                  These cookies help us understand how visitors interact with our website by collecting and reporting information anonymously. This helps us improve our website and services.
                </p>
                <div className="overflow-x-auto">
                  <table className="min-w-full text-sm">
                    <thead>
                      <tr className="border-b border-slate-200">
                        <th className="text-left py-2 pr-4 font-semibold text-slate-700">Cookie Name</th>
                        <th className="text-left py-2 pr-4 font-semibold text-slate-700">Purpose</th>
                        <th className="text-left py-2 font-semibold text-slate-700">Duration</th>
                      </tr>
                    </thead>
                    <tbody className="text-slate-600">
                      <tr className="border-b border-slate-100">
                        <td className="py-2 pr-4 font-mono text-xs">_ga</td>
                        <td className="py-2 pr-4">Google Analytics - distinguishes users</td>
                        <td className="py-2">2 years</td>
                      </tr>
                      <tr className="border-b border-slate-100">
                        <td className="py-2 pr-4 font-mono text-xs">_ga_*</td>
                        <td className="py-2 pr-4">Google Analytics - maintains session state</td>
                        <td className="py-2">2 years</td>
                      </tr>
                      <tr>
                        <td className="py-2 pr-4 font-mono text-xs">_gid</td>
                        <td className="py-2 pr-4">Google Analytics - distinguishes users</td>
                        <td className="py-2">24 hours</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="bg-slate-50 rounded-xl p-6 mb-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="bg-emerald-100 p-2 rounded-lg">
                    <Settings className="h-5 w-5 text-emerald-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-800 m-0">Functional Cookies</h3>
                </div>
                <p className="text-slate-600 leading-relaxed mb-3">
                  These cookies enable enhanced functionality and personalization, such as remembering your language preference or region. They may be set by us or by third-party providers whose services we use on our pages.
                </p>
                <div className="overflow-x-auto">
                  <table className="min-w-full text-sm">
                    <thead>
                      <tr className="border-b border-slate-200">
                        <th className="text-left py-2 pr-4 font-semibold text-slate-700">Cookie Name</th>
                        <th className="text-left py-2 pr-4 font-semibold text-slate-700">Purpose</th>
                        <th className="text-left py-2 font-semibold text-slate-700">Duration</th>
                      </tr>
                    </thead>
                    <tbody className="text-slate-600">
                      <tr className="border-b border-slate-100">
                        <td className="py-2 pr-4 font-mono text-xs">lang</td>
                        <td className="py-2 pr-4">Stores language preference</td>
                        <td className="py-2">1 year</td>
                      </tr>
                      <tr>
                        <td className="py-2 pr-4 font-mono text-xs">tracking_prefs</td>
                        <td className="py-2 pr-4">Shipment tracking display preferences</td>
                        <td className="py-2">30 days</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="bg-slate-50 rounded-xl p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="bg-emerald-100 p-2 rounded-lg">
                    <Target className="h-5 w-5 text-emerald-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-800 m-0">Marketing Cookies</h3>
                </div>
                <p className="text-slate-600 leading-relaxed mb-3">
                  These cookies may be set through our site by our advertising partners. They may be used to build a profile of your interests and show you relevant advertisements on other sites. They do not store directly personal information but are based on uniquely identifying your browser and internet device.
                </p>
                <p className="text-slate-600 leading-relaxed">
                  We currently do not use marketing cookies on our website. If this changes in the future, we will update this policy and request your consent.
                </p>
              </div>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">4. Third-Party Cookies</h2>
              <p className="text-slate-600 leading-relaxed">
                Some cookies are placed by third-party services that appear on our pages. We do not control the dissemination of these cookies. The third parties placing these cookies may include:
              </p>
              <ul className="text-slate-600 space-y-2">
                <li><strong>Google Analytics:</strong> For website analytics and performance measurement</li>
                <li><strong>Supabase:</strong> For authentication and user session management</li>
              </ul>
              <p className="text-slate-600 leading-relaxed mt-4">
                Please refer to the privacy policies of these third parties for information about how they use cookies.
              </p>
            </section>

            <section className="mb-12">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-emerald-100 p-2 rounded-lg">
                  <ToggleRight className="h-5 w-5 text-emerald-600" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900 m-0">5. Managing Cookies</h2>
              </div>
              <p className="text-slate-600 leading-relaxed">
                You have the right to decide whether to accept or reject cookies. You can manage your cookie preferences in the following ways:
              </p>

              <h3 className="text-lg font-semibold text-slate-800 mt-6 mb-3">Browser Settings</h3>
              <p className="text-slate-600 leading-relaxed">
                Most web browsers allow you to control cookies through their settings preferences. You can usually find these settings in the "Options" or "Preferences" menu of your browser. The following links may help:
              </p>
              <ul className="text-slate-600 space-y-2 mt-3">
                <li><a href="https://support.google.com/chrome/answer/95647" target="_blank" rel="noopener noreferrer" className="text-emerald-600 hover:text-emerald-700">Cookie settings in Chrome</a></li>
                <li><a href="https://support.mozilla.org/en-US/kb/enhanced-tracking-protection-firefox-desktop" target="_blank" rel="noopener noreferrer" className="text-emerald-600 hover:text-emerald-700">Cookie settings in Firefox</a></li>
                <li><a href="https://support.apple.com/guide/safari/manage-cookies-sfri11471/mac" target="_blank" rel="noopener noreferrer" className="text-emerald-600 hover:text-emerald-700">Cookie settings in Safari</a></li>
                <li><a href="https://support.microsoft.com/en-us/microsoft-edge/delete-cookies-in-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09" target="_blank" rel="noopener noreferrer" className="text-emerald-600 hover:text-emerald-700">Cookie settings in Edge</a></li>
              </ul>

              <h3 className="text-lg font-semibold text-slate-800 mt-6 mb-3">Opt-Out Tools</h3>
              <p className="text-slate-600 leading-relaxed">
                You can opt out of Google Analytics by installing the <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer" className="text-emerald-600 hover:text-emerald-700">Google Analytics Opt-out Browser Add-on</a>.
              </p>

              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mt-6">
                <p className="text-amber-800 text-sm">
                  <strong>Please note:</strong> If you disable or decline cookies, some features of our website may not function properly, and your user experience may be affected.
                </p>
              </div>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">6. Updates to This Policy</h2>
              <p className="text-slate-600 leading-relaxed">
                We may update this Cookie Policy from time to time to reflect changes in our practices or for other operational, legal, or regulatory reasons. We encourage you to review this policy periodically. The "Last updated" date at the top of this page indicates when this policy was last revised.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">7. Contact Us</h2>
              <p className="text-slate-600 leading-relaxed">
                If you have any questions about our use of cookies, please contact us:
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
