'use client';

import React from 'react';
import { SlidersHorizontal, RotateCcw } from 'lucide-react';

interface FilterSidebarProps {
  filters: {
    state: string;
    city: string;
    course: string;
    minFees: string;
    maxFees: string;
    minRating: string;
    sortBy: string;
  };
  onFilterChange: (name: string, value: string) => void;
  onReset: () => void;
}

const states = [
  'Maharashtra',
  'Tamil Nadu',
  'Delhi',
  'Karnataka',
  'Telangana',
  'Uttar Pradesh',
  'West Bengal',
  'Punjab',
  'Rajasthan',
];

const courses = [
  'Computer Science',
  'Mechanical',
  'Electrical',
  'Civil',
  'Electronics',
  'MBA',
  'MBBS',
];

export default function FilterSidebar({ filters, onFilterChange, onReset }: FilterSidebarProps) {
  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center space-x-2 text-slate-800 dark:text-slate-100">
          <SlidersHorizontal className="h-4.5 w-4.5 text-[#4b41e1]" />
          <h3 className="font-bold text-sm tracking-wide uppercase font-display">Filters</h3>
        </div>
        <button
          onClick={onReset}
          className="flex items-center space-x-1 text-[11px] font-bold text-slate-400 hover:text-red-500 transition-colors"
        >
          <RotateCcw className="h-3 w-3" />
          <span>Reset All</span>
        </button>
      </div>

      {/* Sort By */}
      <div className="space-y-2">
        <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Sort By</label>
        <select
          value={filters.sortBy}
          onChange={(e) => onFilterChange('sortBy', e.target.value)}
          className="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200/60 dark:border-slate-700/60 rounded-xl text-sm focus:outline-none focus:border-[#4b41e1] text-slate-700 dark:text-slate-200"
        >
          <option value="">Featured</option>
          <option value="rating">Highest Rated</option>
          <option value="placement">Top Placement (Average Package)</option>
          <option value="fees">Lowest Fees</option>
          <option value="ranking">NIRF Ranking</option>
        </select>
      </div>

      {/* State Filter */}
      <div className="space-y-2">
        <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">State</label>
        <select
          value={filters.state}
          onChange={(e) => onFilterChange('state', e.target.value)}
          className="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200/60 dark:border-slate-700/60 rounded-xl text-sm focus:outline-none focus:border-[#4b41e1] text-slate-700 dark:text-slate-200"
        >
          <option value="">All States</option>
          {states.map((st) => (
            <option key={st} value={st}>
              {st}
            </option>
          ))}
        </select>
      </div>

      {/* Course Filter */}
      <div className="space-y-2">
        <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Course Stream</label>
        <select
          value={filters.course}
          onChange={(e) => onFilterChange('course', e.target.value)}
          className="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200/60 dark:border-slate-700/60 rounded-xl text-sm focus:outline-none focus:border-[#4b41e1] text-slate-700 dark:text-slate-200"
        >
          <option value="">All Courses</option>
          {courses.map((cr) => (
            <option key={cr} value={cr}>
              {cr}
            </option>
          ))}
        </select>
      </div>

      {/* Fees Ranges */}
      <div className="space-y-2">
        <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Fees Range (Annual)</label>
        <div className="grid grid-cols-2 gap-2">
          <input
            type="number"
            placeholder="Min ₹"
            value={filters.minFees}
            onChange={(e) => onFilterChange('minFees', e.target.value)}
            className="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200/60 dark:border-slate-700/60 rounded-xl text-sm focus:outline-none focus:border-[#4b41e1] text-slate-700 dark:text-slate-200"
          />
          <input
            type="number"
            placeholder="Max ₹"
            value={filters.maxFees}
            onChange={(e) => onFilterChange('maxFees', e.target.value)}
            className="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200/60 dark:border-slate-700/60 rounded-xl text-sm focus:outline-none focus:border-[#4b41e1] text-slate-700 dark:text-slate-200"
          />
        </div>
      </div>

      {/* Minimum Rating */}
      <div className="space-y-2">
        <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Minimum Rating</label>
        <select
          value={filters.minRating}
          onChange={(e) => onFilterChange('minRating', e.target.value)}
          className="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200/60 dark:border-slate-700/60 rounded-xl text-sm focus:outline-none focus:border-[#4b41e1] text-slate-700 dark:text-slate-200"
        >
          <option value="">Any Rating</option>
          <option value="4.5">4.5 & Above</option>
          <option value="4.0">4.0 & Above</option>
          <option value="3.5">3.5 & Above</option>
          <option value="3.0">3.0 & Above</option>
        </select>
      </div>
    </div>
  );
}
