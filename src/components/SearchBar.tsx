import React from 'react';
import { Search } from 'lucide-react';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({ value, onChange }) => {
  return (
    <div className="relative w-full">
      <input
        type="text"
        placeholder="SEARCH TASKS..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-white text-black font-bold brutal-border brutal-shadow-sm px-4 py-2 text-sm placeholder-gray-500 focus:outline-none uppercase"
      />
      <Search className="absolute right-3 top-2.5 w-5 h-5 text-black" />
    </div>
  );
};

// finishing