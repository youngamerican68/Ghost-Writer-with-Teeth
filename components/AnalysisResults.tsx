'use client';

import { DocumentAnalysis } from '@/lib/types';
import ParagraphCard from './ParagraphCard';
import SummaryBar from './SummaryBar';
import LoadingState from './LoadingState';

interface AnalysisResultsProps {
  analysis: DocumentAnalysis | null;
  isLoading: boolean;
  error: string | null;
}

export default function AnalysisResults({
  analysis,
  isLoading,
  error,
}: AnalysisResultsProps) {
  if (isLoading) {
    return <LoadingState />;
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <h3 className="font-semibold text-red-800 mb-2">Analysis Failed</h3>
        <p className="text-sm text-red-700">{error}</p>
      </div>
    );
  }

  if (!analysis) {
    return <EmptyState />;
  }

  return (
    <div className="space-y-4">
      {/* Summary at the top */}
      <SummaryBar analysis={analysis} />

      {/* Paragraphs */}
      <div className="space-y-3">
        <h3 className="font-semibold text-gray-900">
          Paragraph-by-Paragraph Analysis
        </h3>
        {analysis.paragraphs.map((paragraph) => (
          <ParagraphCard key={paragraph.index} paragraph={paragraph} />
        ))}
      </div>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
      <h3 className="font-semibold text-gray-900 mb-3">
        Ready to roast your writing?
      </h3>
      <p className="text-gray-600 mb-4">
        Paste text and hit &quot;Roast my writing&quot; to see a color-coded BS heatmap.
      </p>
      <ul className="space-y-2 text-sm text-gray-600">
        <li className="flex items-start gap-2">
          <span className="text-green-500">✓</span>
          <span>
            <strong>Clarity analysis</strong> - Find jargon, fluff, and confusing passages
          </span>
        </li>
        <li className="flex items-start gap-2">
          <span className="text-yellow-500">✓</span>
          <span>
            <strong>Strategy check</strong> - Identify weak persuasion and poor structure
          </span>
        </li>
        <li className="flex items-start gap-2">
          <span className="text-red-500">✓</span>
          <span>
            <strong>Reality detection</strong> - Call out unsubstantiated claims and BS
          </span>
        </li>
      </ul>
    </div>
  );
}
