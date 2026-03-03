import { Heart, ChevronUp, ArrowLeft } from 'lucide-react';
import { useState } from 'react';

interface TermsAndConditionsProps {
  onBack?: () => void;
}

export default function TermsAndConditions({ onBack }: TermsAndConditionsProps) {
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
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Terms & Conditions</h1>
          <p className="text-gray-600">Last Updated: March 2, 2026</p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8 space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Acceptance of Terms</h2>
            <p className="text-gray-700 leading-relaxed">
              By accessing and using AnimalDateFinder ("the Service"), you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service. We reserve the right to modify or amend the terms and conditions at any time.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">2. User Eligibility</h2>
            <p className="text-gray-700 leading-relaxed">
              By using AnimalDateFinder, you represent and warrant that:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 mt-4">
              <li>You are at least 18 years of age</li>
              <li>You have the legal capacity to enter into a binding agreement</li>
              <li>You are not prohibited by law from using the Service</li>
              <li>You are not a sex offender or predator</li>
              <li>You agree to use the Service only for lawful purposes</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Account Responsibility</h2>

            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">3.1 Account Creation</h3>
                <p className="text-gray-700">
                  You are responsible for creating and maintaining your account. You must provide accurate, current, and complete information during registration.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">3.2 Confidentiality</h3>
                <p className="text-gray-700">
                  You are solely responsible for protecting your password and account information. We are not responsible for any losses or damages caused by unauthorized access to your account. Notify us immediately of any unauthorized use.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">3.3 Accuracy</h3>
                <p className="text-gray-700">
                  You are responsible for maintaining the accuracy of your profile information. We do not verify the authenticity of user information. Deliberately providing false information is grounds for account suspension or termination.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Acceptable Use Policy</h2>

            <p className="text-gray-700 mb-4">You agree NOT to:</p>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>Engage in harassment, bullying, threatening, or abusive behavior</li>
              <li>Send unwanted sexual content or make inappropriate advances</li>
              <li>Use the Service to solicit money or scam other users</li>
              <li>Impersonate another person or entity</li>
              <li>Share explicit or pornographic content</li>
              <li>Violate laws or regulations</li>
              <li>Spam, advertise, or promote products/services without permission</li>
              <li>Attempt to gain unauthorized access to our systems</li>
              <li>Upload malware, viruses, or harmful code</li>
              <li>Violate intellectual property rights</li>
              <li>Stalk, doxx, or threaten other users</li>
              <li>Create multiple accounts to evade bans or restrictions</li>
              <li>Share personal information of others without consent</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Content Ownership & Rights</h2>

            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">5.1 User Content</h3>
                <p className="text-gray-700">
                  You retain ownership of all content you post, upload, or share on AnimalDateFinder (including photos, descriptions, messages). By uploading content, you grant AnimalDateFinder a non-exclusive, royalty-free, worldwide license to use, display, and transmit your content for the purposes of operating the Service.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">5.2 Rights Verification</h3>
                <p className="text-gray-700">
                  You represent and warrant that you own or have the right to share all content you upload. You are responsible for obtaining permission from any individuals appearing in photos or videos.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">5.3 License to AnimalDateFinder</h3>
                <p className="text-gray-700">
                  AnimalDateFinder owns all intellectual property rights to the Service, including design, text, graphics, and features.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Moderation & Content Removal</h2>
            <p className="text-gray-700">
              AnimalDateFinder reserves the right to remove content and/or suspend or terminate accounts that violate this agreement or applicable laws. We may remove content without notice for:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 mt-4">
              <li>Violations of this Terms & Conditions agreement</li>
              <li>Explicit or pornographic content</li>
              <li>Hate speech or discrimination</li>
              <li>Harassment or threatening behavior</li>
              <li>Spam or scams</li>
              <li>Copyright or intellectual property violations</li>
              <li>Illegal activity</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Account Suspension & Termination</h2>

            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">7.1 Grounds for Termination</h3>
                <p className="text-gray-700">
                  We may suspend or terminate your account for violations of this agreement, including but not limited to: harassment, illegal activity, fraud, or repeated policy violations.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">7.2 User-Initiated Termination</h3>
                <p className="text-gray-700">
                  You may delete your account at any time through your account settings. Upon deletion, your data will be removed within 30 days, subject to retention requirements.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">7.3 Appeal Process</h3>
                <p className="text-gray-700">
                  If your account is suspended or terminated, you may appeal by contacting support@animaldatefinder.com with details about your situation.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Subscription & Payment Terms</h2>

            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">8.1 Paid Features</h3>
                <p className="text-gray-700">
                  AnimalDateFinder may offer premium subscription plans. Subscription fees are non-refundable except as required by applicable law.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">8.2 Billing</h3>
                <p className="text-gray-700">
                  By subscribing, you authorize us to charge your payment method for the subscription fee. Billing occurs on a recurring basis until you cancel. You can cancel at any time through your account settings.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">8.3 Price Changes</h3>
                <p className="text-gray-700">
                  We reserve the right to change subscription prices. We will notify you at least 30 days before any price increase applies to your subscription.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">8.4 Refund Policy</h3>
                <p className="text-gray-700">
                  Subscription fees are generally non-refundable. Refunds may be provided at our discretion for billing errors or as required by law.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">9. Disclaimer of Liability</h2>

            <p className="text-gray-700 mb-4">
              ANIMALDASTEFINDER IS PROVIDED ON AN "AS IS" AND "AS AVAILABLE" BASIS. WE MAKE NO WARRANTIES, EXPRESSED OR IMPLIED, REGARDING THE SERVICE. TO THE MAXIMUM EXTENT PERMITTED BY LAW:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>We disclaim all warranties of merchantability, fitness, and non-infringement</li>
              <li>We are not liable for any indirect, incidental, or consequential damages</li>
              <li>We are not responsible for the conduct of other users</li>
              <li>We are not liable for lost data, interruptions, or service outages</li>
              <li>We are not responsible for third-party content or services</li>
              <li>Use of the Service is at your own risk</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">10. Limitation of Liability</h2>
            <p className="text-gray-700">
              Our total liability to you shall not exceed the amount you paid to us in the preceding 12 months, or $100, whichever is less. Some jurisdictions do not allow limitations of liability, so this may not apply to you.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">11. Third-Party Links</h2>
            <p className="text-gray-700">
              AnimalDateFinder may contain links to third-party websites. We are not responsible for the content, accuracy, or practices of external sites. Use third-party services at your own risk.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">12. Governing Law</h2>
            <p className="text-gray-700">
              This agreement shall be governed by and construed in accordance with the laws of the jurisdiction in which AnimalDateFinder operates, without regard to conflict of law principles.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">13. Dispute Resolution</h2>
            <p className="text-gray-700">
              Any disputes arising from these Terms & Conditions shall be resolved through binding arbitration or mediation, except for claims of intellectual property infringement or small claims that may be brought in court.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">14. Contact Us</h2>
            <p className="text-gray-700">
              For questions about these Terms & Conditions, please contact us at:
            </p>
            <div className="mt-4 p-4 bg-gray-50 rounded-lg">
              <p className="text-gray-700"><strong>Email:</strong> legal@animaldatefinder.com</p>
              <p className="text-gray-700 mt-2">We will respond to your inquiry within 30 days.</p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">15. Updates to Terms</h2>
            <p className="text-gray-700">
              We may update these Terms & Conditions at any time. Material changes will be communicated to you, and continued use of the Service constitutes acceptance of the updated terms.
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
