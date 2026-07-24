import React from 'react';
import type { FilterStatus } from '../types/task';

interface FilterBarProps {
  currentFilter: FilterStatus;
  onFilterChange: (filter: FilterStatus) => void;
}

export const FilterBar: React.FC<FilterBarProps> = ({ currentFilter, onFilterChange }) => {
  const filters: FilterStatus[] = ['All', 'Active', 'Completed'];

  return (
    <div className="flex gap-2 w-full">
      {filters.map((f) => {
        const isActive = currentFilter === f;
        return (
          <button
            key={f}
            onClick={() => onFilterChange(f)}
            className={`flex-1 py-1.5 px-2 text-xs font-black uppercase brutal-border transition-all cursor-pointer ${
              isActive
                ? 'bg-black text-white translate-x-[2px] translate-y-[2px] shadow-none'
                : 'bg-white text-black brutal-shadow-sm hover:bg-yellow-100'
            }`}
          >
            [{f}]
          </button>
        );
      })}
    </div>
  );
};


// finisging