'use client';

import { useState, useEffect } from 'react';
import TextInputPanel from '@/components/TextInputPanel';
import BrutalitySlider from '@/components/BrutalitySlider';
import AnalysisResults from '@/components/AnalysisResults';
import { DocumentAnalysis, AnalyzeResponse } from '@/lib/types';

export default function Home() {
  const [text, setText] = useState('');
  const [brutalityLevel, setBrutalityLevel] = useState(5);
  const [isLoading, setIsLoading] = useState(false);
  const [analysis, setAnalysis] = useState<DocumentAnalysis | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [freeAnalysisUsed, setFreeAnalysisUsed] = useState(false);
  const [isPro, setIsPro] = useState(false);

  // Check session status on mount
  useEffect(() => {
    // Check localStorage for usage status
    const used = localStorage.getItem('ghostwriter_free_used') === 'true';
    const pro = localStorage.getItem('ghostwriter_is_pro') === 'true';
    setFreeAnalysisUsed(used);
    setIsPro(pro);
  }, []);

  const canAnalyze = isPro || !freeAnalysisUsed;
  const isValidInput = text.length >= 100 && text.length <= 5000;

  const handleAnalyze = async () => {
    if (!isValidInput || !canAnalyze) return;

    setIsLoading(true);
    setError(null);
    setAnalysis(null);

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          text,
          brutalityLevel,
        }),
      });

      const data: AnalyzeResponse = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Analysis failed');
      }

      setAnalysis(data.data!);

      // Mark free analysis as used
      if (!isPro) {
        localStorage.setItem('ghostwriter_free_used', 'true');
        setFreeAnalysisUsed(true);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpgrade = async () => {
    try {
      const response = await fetch('/api/create-checkout-session', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          returnUrl: window.location.origin,
        }),
      });

      const data = await response.json();

      if (data.url) {
        window.location.href = data.url;
      } else {
        setError('Failed to create checkout session');
      }
    } catch (err) {
      setError('Failed to start checkout process');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Panel - Input */}
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <TextInputPanel
              value={text}
              onChange={setText}
              disabled={isLoading}
            />
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <BrutalitySlider
              value={brutalityLevel}
              onChange={setBrutalityLevel}
              disabled={isLoading}
            />
          </div>

          <div>
            {canAnalyze ? (
              <button
                onClick={handleAnalyze}
                disabled={isLoading || !isValidInput}
                className={`
                  w-full py-3 px-6 rounded-lg font-semibold text-white
                  transition-all duration-200
                  ${
                    isLoading || !isValidInput
                      ? 'bg-gray-400 cursor-not-allowed'
                      : 'bg-gray-900 hover:bg-gray-800 shadow-lg hover:shadow-xl'
                  }
                `}
              >
                {isLoading ? 'Analyzing...' : 'Roast my writing'}
              </button>
            ) : (
              <button
                onClick={handleUpgrade}
                className="w-full py-3 px-6 rounded-lg font-semibold text-white bg-blue-600 hover:bg-blue-700 transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                Upgrade to continue roasting
              </button>
            )}

            {/* Usage note */}
            <p className="text-xs text-gray-500 text-center mt-3">
              {isPro ? (
                'Pro account - unlimited analyses'
              ) : freeAnalysisUsed ? (
                <>
                  You&apos;ve used your free roast.{' '}
                  <button
                    onClick={handleUpgrade}
                    className="text-blue-600 hover:underline"
                  >
                    Upgrade to keep getting roasted.
                  </button>
                </>
              ) : (
                'You get 1 full roast for free. After that, sign up to keep getting roasted.'
              )}
            </p>
          </div>

          {/* Validation messages */}
          {text.length > 0 && text.length < 100 && (
            <p className="text-sm text-amber-600 text-center">
              Please enter at least 100 characters ({100 - text.length} more needed)
            </p>
          )}
          {text.length > 5000 && (
            <p className="text-sm text-red-600 text-center">
              Text is too long. Maximum 5,000 characters allowed.
            </p>
          )}
        </div>

        {/* Right Panel - Results */}
        <div className="lg:sticky lg:top-8 lg:self-start">
          <AnalysisResults
            analysis={analysis}
            isLoading={isLoading}
            error={error}
          />
        </div>
      </div>
    </div>
  );
}
