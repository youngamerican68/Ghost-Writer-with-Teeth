'use client';

import { useState } from 'react';

interface TextInputPanelProps {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  maxLength?: number;
}

export default function TextInputPanel({
  value,
  onChange,
  disabled = false,
  maxLength = 5000,
}: TextInputPanelProps) {
  const charCount = value.length;
  const isOverLimit = charCount > maxLength;
  const isUnderMinimum = charCount > 0 && charCount < 100;

  return (
    <div className="w-full">
      <label
        htmlFor="text-input"
        className="block text-sm font-medium text-gray-700 mb-2"
      >
        Your Text
      </label>
      <textarea
        id="text-input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        placeholder="Paste your pitch deck narrative, landing page copy, or memo here..."
        className={`
          w-full h-64 p-4 border rounded-lg resize-none
          focus:ring-2 focus:ring-blue-500 focus:border-blue-500
          disabled:bg-gray-100 disabled:cursor-not-allowed
          ${isOverLimit ? 'border-red-500' : 'border-gray-300'}
          ${disabled ? 'bg-gray-100' : 'bg-white'}
        `}
      />
      <div className="flex justify-between mt-2 text-sm">
        <div>
          {isUnderMinimum && (
            <span className="text-amber-600">
              Minimum 100 characters required
            </span>
          )}
        </div>
        <div
          className={`
            ${isOverLimit ? 'text-red-500 font-semibold' : 'text-gray-500'}
          `}
        >
          {charCount.toLocaleString()} / {maxLength.toLocaleString()} characters
        </div>
      </div>
    </div>
  );
}
