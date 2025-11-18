'use client';

import { getBrutalityLabel } from '@/lib/types';

interface BrutalitySliderProps {
  value: number;
  onChange: (value: number) => void;
  disabled?: boolean;
}

export default function BrutalitySlider({
  value,
  onChange,
  disabled = false,
}: BrutalitySliderProps) {
  const label = getBrutalityLabel(value);

  // Color based on brutality level
  const getSliderColor = () => {
    if (value <= 3) return 'bg-green-500';
    if (value <= 6) return 'bg-yellow-500';
    if (value <= 8) return 'bg-orange-500';
    return 'bg-red-500';
  };

  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-2">
        <label
          htmlFor="brutality-slider"
          className="block text-sm font-medium text-gray-700"
        >
          Brutality Level
        </label>
        <span className="text-sm font-semibold text-gray-900">
          {value}/10
        </span>
      </div>

      <div className="relative">
        <input
          id="brutality-slider"
          type="range"
          min="0"
          max="10"
          value={value}
          onChange={(e) => onChange(parseInt(e.target.value, 10))}
          disabled={disabled}
          className={`
            w-full h-2 rounded-lg appearance-none cursor-pointer
            disabled:cursor-not-allowed disabled:opacity-50
            ${getSliderColor()}
          `}
          style={{
            background: `linear-gradient(to right,
              #16a34a 0%,
              #16a34a 30%,
              #facc15 30%,
              #facc15 60%,
              #f97316 60%,
              #f97316 80%,
              #ef4444 80%,
              #ef4444 100%)`,
          }}
        />
      </div>

      <div className="mt-3 text-center">
        <span
          className={`
            inline-block px-3 py-1 rounded-full text-sm font-medium
            ${value <= 3 ? 'bg-green-100 text-green-800' : ''}
            ${value > 3 && value <= 6 ? 'bg-yellow-100 text-yellow-800' : ''}
            ${value > 6 && value <= 8 ? 'bg-orange-100 text-orange-800' : ''}
            ${value > 8 ? 'bg-red-100 text-red-800' : ''}
          `}
        >
          {label}
        </span>
      </div>

      <div className="flex justify-between mt-2 text-xs text-gray-500">
        <span>Gentle</span>
        <span>Brutal</span>
      </div>
    </div>
  );
}
