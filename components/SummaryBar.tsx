'use client';

import { DocumentAnalysis, AnalysisSummary } from '@/lib/types';

interface SummaryBarProps {
  analysis: DocumentAnalysis;
}

export default function SummaryBar({ analysis }: SummaryBarProps) {
  const summary = calculateSummary(analysis);

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <h3 className="font-semibold text-gray-900 mb-3">Analysis Summary</h3>

      {/* Severity counts */}
      <div className="flex gap-4 mb-4">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <span className="text-sm text-gray-700">
            <strong>{summary.redCount}</strong> critical
          </span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
          <span className="text-sm text-gray-700">
            <strong>{summary.yellowCount}</strong> moderate
          </span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
          <span className="text-sm text-gray-700">
            <strong>{summary.greenCount}</strong> minor
          </span>
        </div>
      </div>

      {/* Visual bar */}
      <div className="h-2 rounded-full bg-gray-200 overflow-hidden flex mb-4">
        {summary.redCount > 0 && (
          <div
            className="bg-red-500 h-full"
            style={{
              width: `${(summary.redCount / analysis.paragraphs.length) * 100}%`,
            }}
          ></div>
        )}
        {summary.yellowCount > 0 && (
          <div
            className="bg-yellow-500 h-full"
            style={{
              width: `${(summary.yellowCount / analysis.paragraphs.length) * 100}%`,
            }}
          ></div>
        )}
        {summary.greenCount > 0 && (
          <div
            className="bg-green-500 h-full"
            style={{
              width: `${(summary.greenCount / analysis.paragraphs.length) * 100}%`,
            }}
          ></div>
        )}
      </div>

      {/* Top issues */}
      {summary.topIssues.length > 0 && (
        <div>
          <h4 className="text-sm font-medium text-gray-700 mb-2">
            Main problems to address:
          </h4>
          <ul className="space-y-1">
            {summary.topIssues.map((issue, idx) => (
              <li key={idx} className="text-sm text-gray-600 flex items-start gap-2">
                <span className="text-red-500 mt-0.5">•</span>
                {issue}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Overall verdict */}
      <div className="mt-4 pt-4 border-t border-gray-200">
        <p className="text-sm text-gray-600">
          {getVerdict(summary)}
        </p>
      </div>
    </div>
  );
}

function calculateSummary(analysis: DocumentAnalysis): AnalysisSummary {
  let greenCount = 0;
  let yellowCount = 0;
  let redCount = 0;

  const issueTitles: string[] = [];

  analysis.paragraphs.forEach((para) => {
    switch (para.overallSeverity) {
      case 'green':
        greenCount++;
        break;
      case 'yellow':
        yellowCount++;
        break;
      case 'red':
        redCount++;
        break;
    }

    // Collect issue titles for red and yellow severity
    para.issues.forEach((issue) => {
      if (issue.severity === 'red' || issue.severity === 'yellow') {
        issueTitles.push(issue.title);
      }
    });
  });

  // Get top 3 recurring issues (simplified - just take first 3 unique)
  const uniqueIssues = [...new Set(issueTitles)];
  const topIssues = uniqueIssues.slice(0, 3);

  return {
    greenCount,
    yellowCount,
    redCount,
    topIssues,
  };
}

function getVerdict(summary: AnalysisSummary): string {
  const total = summary.greenCount + summary.yellowCount + summary.redCount;

  if (total === 0) {
    return 'No paragraphs analyzed.';
  }

  const redRatio = summary.redCount / total;
  const yellowRatio = summary.yellowCount / total;

  if (redRatio > 0.5) {
    return 'This document needs significant work. Focus on the red issues first.';
  }

  if (redRatio > 0.2) {
    return 'Several critical issues to address. Prioritize the red sections.';
  }

  if (yellowRatio > 0.5) {
    return 'Decent foundation, but many areas need improvement.';
  }

  if (yellowRatio > 0.2) {
    return 'Good overall, with room for improvement in a few areas.';
  }

  return 'Strong writing! Only minor polish needed.';
}
