'use client';

import React from 'react';
import Link from 'next/link';
import { useCompareContext } from '@/context/CompareContext';
import { X, BarChart3, Trash2 } from 'lucide-react';

export default function CompareBar() {
  const { compareList, removeFromCompare, clearCompare } = useCompareContext();

  if (compareList.length === 0) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-slate-950/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 shadow-[0_-8px_30px_rgb(0,0,0,0.06)] animate-in slide-in-from-bottom duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        {/* Left Side: Selected count */}
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-[#4b41e1]/10 rounded-xl text-[#4b41e1]">
            <BarChart3 className="h-5 w-5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100">
              Comparing Colleges ({compareList.length} of 3)
            </h4>
            <p className="text-xs text-slate-500">Select at least 2 colleges to compare</p>
          </div>
        </div>

        {/* Center: Selected College list */}
        <div className="flex flex-wrap items-center gap-3">
          {compareList.map((college) => (
            <div
              key={college.id}
              className="flex items-center space-x-2 px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 group"
            >
              <span className="text-xs font-bold text-slate-800 dark:text-slate-200 max-w-[120px] truncate">
                {college.name}
              </span>
              <button
                onClick={() => removeFromCompare(college.id)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-0.5 rounded-lg hover:bg-slate-200/50 dark:hover:bg-slate-800"
                aria-label={`Remove ${college.name} from comparison`}
              >
                <X className="h-3 w-3" />
              </button>
            </div>
          ))}
        </div>

        {/* Right Side: Action Buttons */}
        <div className="flex items-center space-x-2 sm:ml-auto">
          <button
            onClick={clearCompare}
            className="flex items-center space-x-1.5 px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span>Clear</span>
          </button>
          
          <Link
            href="/compare"
            className={`flex items-center space-x-1.5 px-5 py-2.5 rounded-xl text-xs font-semibold text-white transition-all shadow-md ${
              compareList.length >= 2
                ? 'bg-[#4b41e1] hover:bg-[#382fcc] shadow-[#4b41e1]/20 hover:shadow-lg'
                : 'bg-slate-300 dark:bg-slate-800 cursor-not-allowed pointer-events-none'
            }`}
          >
            <BarChart3 className="h-3.5 w-3.5" />
            <span>Compare Now</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
