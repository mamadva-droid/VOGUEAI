
import React from 'react';
import { SelectionOption } from '../types';

interface OptionSelectorProps {
  title: string;
  options: SelectionOption[];
  selectedValue: string;
  onChange: (value: string) => void;
}

const OptionSelector: React.FC<OptionSelectorProps> = ({ title, options, selectedValue, onChange }) => {
  return (
    <div className="space-y-3">
      <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-[0.2em]">{title}</h3>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
        {options.map((option) => (
          <button
            key={option.id}
            onClick={() => onChange(option.id)}
            className={`p-3 text-left rounded-xl border transition-all duration-200 ${
              selectedValue === option.id 
                ? 'bg-white/10 border-white/30 ring-1 ring-white/20' 
                : 'bg-white/5 border-transparent hover:bg-white/10'
            }`}
          >
            <p className="text-sm font-medium text-white">{option.label}</p>
            {option.description && (
              <p className="text-[10px] text-gray-400 mt-1 leading-tight">{option.description}</p>
            )}
          </button>
        ))}
      </div>
    </div>
  );
};

export default OptionSelector;
