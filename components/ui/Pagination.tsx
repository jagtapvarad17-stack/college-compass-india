'use client';

import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function Pagination({ page, totalPages, onPageChange }: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages = [];
  const maxPagesToShow = 5;
  
  let startPage = Math.max(1, page - Math.floor(maxPagesToShow / 2));
  let endPage = Math.min(totalPages, startPage + maxPagesToShow - 1);
  
  if (endPage - startPage + 1 < maxPagesToShow) {
    startPage = Math.max(1, endPage - maxPagesToShow + 1);
  }

  for (let i = startPage; i <= endPage; i++) {
    pages.push(i);
  }

  return (
    <div className="flex items-center justify-center space-x-1.5 my-8">
      {/* Prev button */}
      <button
        onClick={() => onPageChange(page - 1)}
        disabled={page === 1}
        className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 disabled:hover:bg-transparent transition-all"
        aria-label="Previous page"
      >
        <ChevronLeft className="h-4.5 w-4.5" />
      </button>

      {/* Numerical buttons */}
      {startPage > 1 && (
        <>
          <button
            onClick={() => onPageChange(1)}
            className={`w-9.5 h-9.5 rounded-xl text-sm font-semibold transition-all ${
              page === 1
                ? 'bg-[#4b41e1] text-white shadow-md shadow-[#4b41e1]/20'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            1
          </button>
          {startPage > 2 && <span className="text-slate-400 px-1 text-sm">...</span>}
        </>
      )}

      {pages.map((p) => (
        <button
          key={p}
          onClick={() => onPageChange(p)}
          className={`w-9.5 h-9.5 rounded-xl text-sm font-semibold transition-all ${
            page === p
              ? 'bg-[#4b41e1] text-white shadow-md shadow-[#4b41e1]/20'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
          }`}
        >
          {p}
        </button>
      ))}

      {endPage < totalPages && (
        <>
          {endPage < totalPages - 1 && <span className="text-slate-400 px-1 text-sm">...</span>}
          <button
            onClick={() => onPageChange(totalPages)}
            className={`w-9.5 h-9.5 rounded-xl text-sm font-semibold transition-all ${
              page === totalPages
                ? 'bg-[#4b41e1] text-white shadow-md shadow-[#4b41e1]/20'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            {totalPages}
          </button>
        </>
      )}

      {/* Next button */}
      <button
        onClick={() => onPageChange(page + 1)}
        disabled={page === totalPages}
        className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 disabled:hover:bg-transparent transition-all"
        aria-label="Next page"
      >
        <ChevronRight className="h-4.5 w-4.5" />
      </button>
    </div>
  );
}
