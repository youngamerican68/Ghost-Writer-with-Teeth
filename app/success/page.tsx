'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function SuccessPage() {
  useEffect(() => {
    // Mark user as Pro in localStorage
    // TODO: In production, verify the session with Stripe webhook
    // and update the user's status in the database
    localStorage.setItem('ghostwriter_is_pro', 'true');
  }, []);

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="bg-white rounded-lg shadow-lg border border-gray-200 p-8 text-center">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg
            className="w-8 h-8 text-green-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>

        <h1 className="text-2xl font-bold text-gray-900 mb-4">
          Welcome to Pro!
        </h1>

        <p className="text-gray-600 mb-6">
          Your account is now upgraded. You have unlimited access to roast your
          documents with Ghostwriter with Teeth.
        </p>

        <div className="bg-gray-50 rounded-lg p-4 mb-6">
          <h2 className="font-semibold text-gray-900 mb-2">What you get:</h2>
          <ul className="text-sm text-gray-600 space-y-2">
            <li className="flex items-center gap-2">
              <span className="text-green-500">✓</span>
              Unlimited document analyses
            </li>
            <li className="flex items-center gap-2">
              <span className="text-green-500">✓</span>
              All brutality levels (0-10)
            </li>
            <li className="flex items-center gap-2">
              <span className="text-green-500">✓</span>
              Full clarity, strategy, and BS detection
            </li>
          </ul>
        </div>

        <Link
          href="/"
          className="inline-block bg-gray-900 text-white font-semibold py-3 px-6 rounded-lg hover:bg-gray-800 transition-colors"
        >
          Start roasting
        </Link>

        <p className="text-xs text-gray-500 mt-6">
          Need help? Contact support@ghostwriterwithteeth.com
        </p>
      </div>
    </div>
  );
}
