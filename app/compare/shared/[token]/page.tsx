'use client';

import React from 'react';
import { useParams } from 'next/navigation';
import { useSharedComparison } from '@/hooks/useComparisons';
import { exportComparisonPDF } from '@/lib/pdfExport';
import ComparisonTable from '@/components/ui/ComparisonTable';
import EmptyState from '@/components/ui/EmptyState';
import { BarChart3, Download, Compass, Loader2, Sparkles, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function SharedComparisonPage() {
  const params = useParams();
  const token = params.token as string;

  const { data, isLoading, error } = useSharedComparison(token);
  const comparison = data?.comparison;

  const colleges = comparison?.colleges.map((cc: any) => cc.college) || [];

  const handleExportPDF = () => {
    if (colleges.length > 0) {
      exportComparisonPDF(colleges);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 font-body flex-grow flex flex-col">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div className="space-y-1">
          <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-[#4b41e1]/10 text-[#4b41e1] font-bold text-[10px] uppercase tracking-wider mb-2">
            <Sparkles className="h-3 w-3 text-amber-500 fill-amber-500/25" />
            <span>Shared College Comparison</span>
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold font-display text-slate-800 dark:text-slate-100">
            {comparison ? comparison.comparisonName : 'Shared Comparison'}
          </h1>
          <p className="text-xs text-slate-500">
            This comparison was shared by a CollegeCompass student.
          </p>
        </div>

        {colleges.length > 0 && (
          <div className="flex items-center space-x-2">
            <button
              onClick={handleExportPDF}
              className="flex items-center space-x-1.5 px-4.5 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white shadow-md shadow-emerald-500/10 text-xs font-semibold transition-all cursor-pointer"
            >
              <Download className="h-4 w-4" />
              <span>Export PDF Report</span>
            </button>
            
            <Link
              href="/colleges"
              className="flex items-center space-x-1.5 px-4.5 py-3 rounded-2xl border border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-650 dark:text-slate-350 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors"
            >
              <Compass className="h-4 w-4" />
              <span>Create My Own Compare</span>
            </Link>
          </div>
        )}
      </div>

      {/* Grid */}
      <div className="flex-grow flex flex-col justify-center h-full">
        {isLoading && (
          <div className="py-24 text-center space-y-4">
            <Loader2 className="h-10 w-10 animate-spin text-[#4b41e1] mx-auto" />
            <p className="text-sm font-semibold text-slate-500">Fetching shared comparison details...</p>
          </div>
        )}

        {error && (
          <div className="my-auto">
            <EmptyState
              title="Shared Link Invalid"
              description="This shared comparison link might have been removed, or the share token is incorrect."
              actionLabel="Return Home"
              actionHref="/"
            />
          </div>
        )}

        {!isLoading && !error && colleges.length > 0 && (
          <div className="space-y-4">
            <ComparisonTable colleges={colleges} />
            
            <div className="flex items-center space-x-2 text-xs text-slate-500 font-semibold p-4 border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl bg-white/50 dark:bg-slate-900/50">
              <Sparkles className="h-4 w-4 text-emerald-500" />
              <span>Green highlights represent the best values among the compared institutions for that specific parameter.</span>
            </div>
          </div>
        )}
      </div>

    </div>
  );
}
