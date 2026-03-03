import { Heart } from 'lucide-react';

interface FooterProps {
  onPrivacyClick?: () => void;
  onTermsClick?: () => void;
}

export default function Footer({ onPrivacyClick, onTermsClick }: FooterProps) {
  return (
    <footer className="bg-gray-900 text-gray-300 py-8 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div className="flex items-center space-x-3">
            <div className="inline-flex items-center justify-center w-10 h-10 bg-gradient-to-br from-pink-500 to-red-500 rounded-full">
              <Heart className="w-5 h-5 text-white fill-white" />
            </div>
            <div>
              <p className="font-semibold text-white">AnimalDateFinder</p>
              <p className="text-sm">Find the perfect match for your pet</p>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/" className="hover:text-pink-400 transition">
                  Home
                </a>
              </li>
              <li>
                <button
                  onClick={onPrivacyClick}
                  className="hover:text-pink-400 transition text-left"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  onClick={onTermsClick}
                  className="hover:text-pink-400 transition text-left"
                >
                  Terms & Conditions
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Support</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="mailto:support@animaldatefinder.com" className="hover:text-pink-400 transition">
                  support@animaldatefinder.com
                </a>
              </li>
              <li>
                <a href="mailto:privacy@animaldatefinder.com" className="hover:text-pink-400 transition">
                  privacy@animaldatefinder.com
                </a>
              </li>
              <li>
                <a href="mailto:legal@animaldatefinder.com" className="hover:text-pink-400 transition">
                  legal@animaldatefinder.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <p className="text-sm text-gray-400 text-center">
            &copy; 2026 AnimalDateFinder. All rights reserved.
          </p>
          <p className="text-xs text-gray-500 text-center mt-2">
            By using this service, you agree to our{' '}
            <button
              onClick={onTermsClick}
              className="text-pink-400 hover:underline"
            >
              Terms & Conditions
            </button>
            {' '}and{' '}
            <button
              onClick={onPrivacyClick}
              className="text-pink-400 hover:underline"
            >
              Privacy Policy
            </button>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}
