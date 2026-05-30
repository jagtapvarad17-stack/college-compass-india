'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { useCollegeSuggestions } from '@/hooks/useColleges';
import { Search, MapPin, ArrowRight, Loader2 } from 'lucide-react';

interface SearchAutocompleteProps {
  placeholder?: string;
  className?: string;
}

export default function SearchAutocomplete({
  placeholder = 'Search colleges by name, city, or state...',
  className = '',
}: SearchAutocompleteProps) {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();
  const dropdownRef = useRef<HTMLDivElement>(null);

  const { data, isLoading } = useCollegeSuggestions(query);
  const suggestions = data?.suggestions || [];

  // Close dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      setIsOpen(false);
      router.push(`/colleges?q=${encodeURIComponent(query.trim())}`);
    }
  };

  const handleSuggestionClick = (collegeId: string) => {
    setIsOpen(false);
    router.push(`/college/${collegeId}`);
  };

  return (
    <div className={`relative w-full max-w-2xl ${className}`} ref={dropdownRef}>
      {/* Search Input Box */}
      <form onSubmit={handleSearchSubmit} className="relative flex items-center">
        <div className="absolute left-4 text-slate-400">
          {isLoading ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : (
            <Search className="h-5 w-5" />
          )}
        </div>
        <input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          placeholder={placeholder}
          className="w-full pl-12 pr-28 py-4.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl shadow-[#131b2e]/5 focus:outline-none focus:border-[#4b41e1] focus:ring-2 focus:ring-[#4b41e1]/10 text-slate-800 dark:text-slate-100 placeholder-slate-400 text-sm md:text-base transition-all font-body"
        />
        <button
          type="submit"
          className="absolute right-2 px-4.5 py-2.5 bg-[#4b41e1] hover:bg-[#382fcc] text-white rounded-xl text-xs md:text-sm font-semibold shadow-md shadow-[#4b41e1]/15 hover:shadow-lg transition-all duration-200"
        >
          Explore
        </button>
      </form>

      {/* Autocomplete Dropdown list */}
      {isOpen && query.length >= 2 && (
        <div className="absolute left-0 right-0 mt-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden z-50 max-h-72 overflow-y-auto animate-in fade-in duration-100">
          {isLoading && suggestions.length === 0 && (
            <div className="p-4.5 text-center text-sm text-slate-500 flex items-center justify-center space-x-2">
              <Loader2 className="h-4 w-4 animate-spin text-[#4b41e1]" />
              <span>Searching...</span>
            </div>
          )}

          {!isLoading && suggestions.length === 0 && (
            <div className="p-4.5 text-center text-sm text-slate-500">
              No colleges found matching "{query}"
            </div>
          )}

          {suggestions.length > 0 && (
            <div className="py-2">
              <div className="px-4 py-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                Matching Institutions
              </div>
              {suggestions.map((item: any) => (
                <button
                  key={item.id}
                  onClick={() => handleSuggestionClick(item.id)}
                  className="w-full text-left px-4.5 py-3 hover:bg-slate-50 dark:hover:bg-slate-800/50 flex items-center justify-between group transition-colors"
                >
                  <div className="flex flex-col min-w-0 pr-4">
                    <span className="text-sm font-bold text-slate-800 dark:text-slate-100 group-hover:text-[#4b41e1] transition-colors truncate">
                      {item.name}
                    </span>
                    <div className="flex items-center text-[11px] text-slate-400 mt-0.5">
                      <MapPin className="h-3 w-3 mr-1" />
                      <span>{item.city}, {item.state}</span>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-slate-300 group-hover:text-[#4b41e1] group-hover:translate-x-1 transition-all flex-shrink-0" />
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
