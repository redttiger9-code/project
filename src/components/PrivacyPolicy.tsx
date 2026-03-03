import { Heart, ChevronUp, ArrowLeft } from 'lucide-react';
import { useState } from 'react';

interface PrivacyPolicyProps {
  onBack?: () => void;
}

export default function PrivacyPolicy({ onBack }: PrivacyPolicyProps) {
  const [showTop, setShowTop] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-orange-50">
      <div className="max-w-4xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-pink-500 to-red-500 rounded-full mb-4">
            <Heart className="w-6 h-6 text-white fill-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Privacy Policy</h1>
          <p className="text-gray-600">Last Updated: March 2, 2026</p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8 space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Introduction</h2>
            <p className="text-gray-700 leading-relaxed">
              AnimalDateFinder ("we," "us," "our," or "Company") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our mobile application and website (the "Service").
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Information We Collect</h2>

            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">2.1 Account Information</h3>
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>Email address</li>
                  <li>Full name</li>
                  <li>Password (encrypted)</li>
                  <li>Account creation date</li>
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">2.2 Profile Information</h3>
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>Bio and personal description</li>
                  <li>Age and gender</li>
                  <li>Location (city, latitude, longitude if enabled)</li>
                  <li>Profile photographs</li>
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">2.3 Animal Information</h3>
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>Animal species and breed</li>
                  <li>Animal age and name</li>
                  <li>Animal photographs and descriptions</li>
                  <li>Animal health and behavior information you choose to share</li>
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">2.4 Communication Data</h3>
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>Messages sent between users</li>
                  <li>Matching preferences and interactions</li>
                  <li>Support communications and inquiries</li>
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">2.5 Payment Information</h3>
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>Subscription status and plan details</li>
                  <li>Payment transaction history</li>
                  <li>Billing information (processed securely by Stripe)</li>
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">2.6 Technical Data</h3>
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>Device information (type, OS, browser)</li>
                  <li>IP address and usage logs</li>
                  <li>Cookies and similar tracking technologies</li>
                </ul>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">3. How We Use Your Information</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li><strong>Account Management:</strong> Creating and managing your account</li>
              <li><strong>Matching System:</strong> Recommending potential matches based on preferences</li>
              <li><strong>Location Services:</strong> Calculating distances between users for matching</li>
              <li><strong>Messaging:</strong> Facilitating communication between matched users</li>
              <li><strong>Payment Processing:</strong> Processing subscriptions and payments</li>
              <li><strong>Service Improvement:</strong> Analyzing usage to improve features and user experience</li>
              <li><strong>Legal Compliance:</strong> Fulfilling legal obligations and preventing fraud</li>
              <li><strong>Support:</strong> Responding to your inquiries and providing customer support</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Third-Party Services</h2>

            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">4.1 Supabase</h3>
                <p className="text-gray-700">
                  We use Supabase for authentication, database storage, and file storage. Your data is encrypted and stored securely. Supabase has its own privacy policy, and data is processed according to their terms.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">4.2 Stripe</h3>
                <p className="text-gray-700">
                  Payment information is processed through Stripe. We do not store credit card details. Stripe handles all payment processing and complies with PCI DSS standards. Refer to Stripe's privacy policy for more information.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">4.3 Hosting Provider</h3>
                <p className="text-gray-700">
                  Our application is hosted on cloud infrastructure. Your data may be processed in data centers operated by our hosting providers, which maintain industry-standard security protocols.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Data Security</h2>
            <p className="text-gray-700 mb-4">
              We implement comprehensive security measures to protect your information, including:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>Encryption of data in transit (HTTPS/TLS)</li>
              <li>Encryption of sensitive data at rest</li>
              <li>Secure password hashing</li>
              <li>Regular security audits and updates</li>
              <li>Access controls and authentication protocols</li>
              <li>Role-based access to data</li>
            </ul>
            <p className="text-gray-700 mt-4">
              However, no system is 100% secure. While we strive to protect your information, we cannot guarantee absolute security.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Your Privacy Rights</h2>

            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">6.1 Right to Access</h3>
                <p className="text-gray-700">
                  You have the right to request access to the personal information we hold about you.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">6.2 Right to Correction</h3>
                <p className="text-gray-700">
                  You can update or correct your personal information through your account settings at any time.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">6.3 Right to Deletion</h3>
                <p className="text-gray-700">
                  You may request deletion of your account and associated personal data. Some information may be retained for legal compliance, fraud prevention, or legitimate business purposes.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">6.4 Right to Data Portability</h3>
                <p className="text-gray-700">
                  You can request a copy of your personal information in a portable format.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">6.5 Right to Withdraw Consent</h3>
                <p className="text-gray-700">
                  You can withdraw consent for data processing at any time, though this may limit functionality of the Service.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Data Retention</h2>
            <p className="text-gray-700">
              We retain personal information for as long as your account is active or as needed to provide the Service. When you delete your account, we delete your personal data within 30 days, except where we must retain information for legal, tax, or business purposes. Some information may be retained in anonymized form for analytics.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Children's Privacy</h2>
            <p className="text-gray-700">
              Our Service is not intended for children under 18 years of age. We do not knowingly collect personal information from children under 18. If we become aware that a child under 18 has provided us with personal information, we will take steps to delete such information and terminate the child's account.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">9. GDPR Compliance</h2>
            <p className="text-gray-700">
              For users in the European Union, we comply with the General Data Protection Regulation (GDPR). Your rights under GDPR include the right to access, rectify, erase, restrict processing, data portability, and object to processing. Contact us with any GDPR-related inquiries.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">10. Contact Us</h2>
            <p className="text-gray-700">
              If you have questions about this Privacy Policy or our privacy practices, please contact us at:
            </p>
            <div className="mt-4 p-4 bg-gray-50 rounded-lg">
              <p className="text-gray-700"><strong>Email:</strong> privacy@animaldatefinder.com</p>
              <p className="text-gray-700 mt-2">We will respond to your inquiry within 30 days.</p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">11. Policy Updates</h2>
            <p className="text-gray-700">
              We may update this Privacy Policy from time to time. We will notify you of material changes by updating the "Last Updated" date. Your continued use of the Service constitutes acceptance of the updated Privacy Policy.
            </p>
          </section>
        </div>

        <div className="mt-12 text-center">
          {onBack ? (
            <button
              onClick={onBack}
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-pink-500 to-red-500 text-white rounded-lg font-semibold hover:from-pink-600 hover:to-red-600 transition"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to App
            </button>
          ) : (
            <a
              href="/"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-pink-500 to-red-500 text-white rounded-lg font-semibold hover:from-pink-600 hover:to-red-600 transition"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to App
            </a>
          )}
        </div>
      </div>

      {showTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 bg-gradient-to-r from-pink-500 to-red-500 text-white p-3 rounded-full shadow-lg hover:from-pink-600 hover:to-red-600 transition"
        >
          <ChevronUp className="w-6 h-6" />
        </button>
      )}
    </div>
  );
}
