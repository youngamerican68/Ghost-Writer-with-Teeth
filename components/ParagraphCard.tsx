'use client';

import { useState } from 'react';
import { ParagraphAnalysis, Issue } from '@/lib/types';

interface ParagraphCardProps {
  paragraph: ParagraphAnalysis;
  isExpanded?: boolean;
  onToggle?: () => void;
}

export default function ParagraphCard({
  paragraph,
  isExpanded = false,
  onToggle,
}: ParagraphCardProps) {
  const [expanded, setExpanded] = useState(isExpanded);

  const handleToggle = () => {
    setExpanded(!expanded);
    onToggle?.();
  };

  const severityColors = {
    green: {
      border: 'border-l-green-500',
      bg: 'bg-green-50',
      dot: 'bg-green-500',
      text: 'text-green-700',
    },
    yellow: {
      border: 'border-l-yellow-500',
      bg: 'bg-yellow-50',
      dot: 'bg-yellow-500',
      text: 'text-yellow-700',
    },
    red: {
      border: 'border-l-red-500',
      bg: 'bg-red-50',
      dot: 'bg-red-500',
      text: 'text-red-700',
    },
  };

  const colors = severityColors[paragraph.overallSeverity];

  return (
    <div
      className={`
        bg-white rounded-lg border border-gray-200 overflow-hidden
        transition-all duration-200 hover:shadow-md cursor-pointer
        border-l-4 ${colors.border}
      `}
      onClick={handleToggle}
    >
      {/* Paragraph preview */}
      <div className="p-4">
        <div className="flex items-start gap-3">
          <div className={`w-3 h-3 rounded-full mt-1.5 flex-shrink-0 ${colors.dot}`}></div>
          <div className="flex-1 min-w-0">
            <p className="text-gray-700 text-sm line-clamp-3">
              {paragraph.text}
            </p>
            <div className="mt-2 flex items-center gap-2 text-xs text-gray-500">
              <span>{paragraph.issues.length} issue{paragraph.issues.length !== 1 ? 's' : ''}</span>
              <span>•</span>
              <span className="capitalize">{paragraph.overallSeverity}</span>
              <span className="ml-auto">
                {expanded ? '▲ Collapse' : '▼ Expand'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Expanded issues */}
      {expanded && paragraph.issues.length > 0 && (
        <div className={`border-t border-gray-200 ${colors.bg} p-4`}>
          <h4 className="font-semibold text-sm text-gray-900 mb-3">Issues Found</h4>
          <div className="space-y-4">
            {paragraph.issues.map((issue, idx) => (
              <IssueCard key={idx} issue={issue} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function IssueCard({ issue }: { issue: Issue }) {
  const categoryColors = {
    clarity: 'bg-blue-100 text-blue-800',
    strategy: 'bg-purple-100 text-purple-800',
    reality: 'bg-orange-100 text-orange-800',
  };

  const severityIcons = {
    green: '✓',
    yellow: '⚠',
    red: '✗',
  };

  return (
    <div className="bg-white rounded-lg p-3 border border-gray-200">
      <div className="flex items-start gap-2 mb-2">
        <span className="text-lg">{severityIcons[issue.severity]}</span>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span
              className={`
                px-2 py-0.5 rounded text-xs font-medium capitalize
                ${categoryColors[issue.category]}
              `}
            >
              {issue.category}
            </span>
          </div>
          <h5 className="font-semibold text-sm text-gray-900">{issue.title}</h5>
        </div>
      </div>

      <p className="text-sm text-gray-600 mb-2">{issue.description}</p>

      <div className="bg-gray-50 rounded p-2">
        <p className="text-xs font-medium text-gray-500 mb-1">Suggestion:</p>
        <p className="text-sm text-gray-700">{issue.suggestion}</p>
      </div>
    </div>
  );
}
