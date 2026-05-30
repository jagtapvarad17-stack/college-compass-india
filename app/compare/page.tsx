'use client';

import React, { useState, useEffect } from 'react';
import { useCompareContext } from '@/context/CompareContext';
import { useSaveComparison } from '@/hooks/useComparisons';
import { useAuthContext } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { exportComparisonPDF } from '@/lib/pdfExport';
import ComparisonTable from '@/components/ui/ComparisonTable';
import EmptyState from '@/components/ui/EmptyState';
import { BarChart3, Download, Share2, Save, Trash2, ArrowLeft, Loader2, Sparkles, AlertCircle, Copy, Check } from 'lucide-react';
import Link from 'next/link';

export default function ComparePage() {
  const { compareList, removeFromCompare, clearCompare } = useCompareContext();
  const { user } = useAuthContext();
  const router = useRouter();
  const saveComparisonMutation = useSaveComparison();

  // Full colleges detailed list loaded from database if they are in compareList
  const [collegesDetails, setCollegesDetails] = useState<any[]>([]);
  const [loadingDetails, setLoadingDetails] = useState(false);
  
  // Save Comparison Modal State
  const [showSaveModal, setShowSaveModal] = useState(false);
  const [comparisonName, setComparisonName] = useState('');
  const [saveError, setSaveError] = useState('');
  const [saveSuccess, setSaveSuccess] = useState('');

  // Share state
  const [shareToken, setShareToken] = useState('');
  const [copiedShareLink, setCopiedShareLink] = useState(false);

  // Fetch detailed data for comparison grid
  useEffect(() => {
    async function fetchCompareDetails() {
      if (compareList.length === 0) {
        setCollegesDetails([]);
        return;
      }
      setLoadingDetails(true);
      try {
        const details = await Promise.all(
          compareList.map(async (item) => {
            const res = await fetch(`/api/colleges/${item.id}`);
            if (!res.ok) throw new Error('Failed to fetch detail');
            const data = await res.json();
            return data.college;
          })
        );
        setCollegesDetails(details);
      } catch (err) {
        console.error('Failed to load compare details:', err);
      } finally {
        setLoadingDetails(false);
      }
    }
    fetchCompareDetails();
  }, [compareList]);

  const handleClear = () => {
    clearCompare();
    setCollegesDetails([]);
    setShareToken('');
  };

  const handleExportPDF = () => {
    if (collegesDetails.length > 0) {
      exportComparisonPDF(collegesDetails);
    }
  };

  const handleSaveComparison = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaveError('');
    setSaveSuccess('');

    if (!user) {
      router.push(`/login?callbackUrl=/compare`);
      return;
    }

    if (!comparisonName.trim()) {
      setSaveError('Please enter a name for this comparison');
      return;
    }

    try {
      const collegeIds = compareList.map((c) => c.id);
      const res = await saveComparisonMutation.mutateAsync({
        comparisonName: comparisonName.trim(),
        collegeIds,
      });
      setSaveSuccess('Comparison saved successfully!');
      setShareToken(res.comparison.shareToken);
      setComparisonName('');
      setTimeout(() => setShowSaveModal(false), 2000);
    } catch (err: any) {
      setSaveError(err.message || 'Failed to save comparison');
    }
  };

  const handleCopyLink = () => {
    if (!shareToken) return;
    const shareUrl = `${window.location.origin}/compare/shared/${shareToken}`;
    navigator.clipboard.writeText(shareUrl);
    setCopiedShareLink(true);
    setTimeout(() => setCopiedShareLink(false), 3000);
  };

  const handleCreateNewShareTokenDirectly = async () => {
    if (!user) {
      router.push(`/login?callbackUrl=/compare`);
      return;
    }
    try {
      const collegeIds = compareList.map((c) => c.id);
      const res = await saveComparisonMutation.mutateAsync({
        comparisonName: `Comparison on ${new Date().toLocaleDateString('en-IN')}`,
        collegeIds,
      });
      setShareToken(res.comparison.shareToken);
      alert('Shareable link generated! Click "Copy Share Link" to share.');
    } catch (err) {
      alert('Failed to generate share token');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 font-body flex-grow flex flex-col">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div className="space-y-1">
          <Link href="/colleges" className="inline-flex items-center space-x-1 text-xs font-semibold text-slate-500 hover:text-[#4b41e1] transition-colors mb-2">
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Discovery</span>
          </Link>
          <h1 className="text-2xl sm:text-3xl font-extrabold font-display text-slate-800 dark:text-slate-100 flex items-center space-x-2">
            <BarChart3 className="h-7 w-7 text-[#4b41e1]" />
            <span>Comparison Matrix</span>
          </h1>
        </div>

        {compareList.length >= 2 && (
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={handleExportPDF}
              disabled={loadingDetails}
              className="flex items-center space-x-1.5 px-4.5 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 text-white shadow-md shadow-emerald-500/10 text-xs font-semibold transition-all cursor-pointer"
            >
              <Download className="h-4 w-4" />
              <span>Export PDF Report</span>
            </button>

            {shareToken ? (
              <button
                onClick={handleCopyLink}
                className="flex items-center space-x-1.5 px-4.5 py-3 rounded-2xl bg-[#4b41e1] hover:bg-[#382fcc] text-white shadow-md shadow-[#4b41e1]/10 text-xs font-semibold transition-all cursor-pointer"
              >
                {copiedShareLink ? <Check className="h-4 w-4 text-emerald-300" /> : <Share2 className="h-4 w-4" />}
                <span>{copiedShareLink ? 'Link Copied!' : 'Copy Share Link'}</span>
              </button>
            ) : (
              <button
                onClick={user ? () => setShowSaveModal(true) : handleCreateNewShareTokenDirectly}
                className="flex items-center space-x-1.5 px-4.5 py-3 rounded-2xl bg-[#131b2e] hover:bg-[#131b2e]/90 text-white shadow-md text-xs font-semibold transition-all border border-slate-700/30 cursor-pointer"
              >
                <Save className="h-4 w-4" />
                <span>Save & Share</span>
              </button>
            )}

            <button
              onClick={handleClear}
              className="flex items-center space-x-1.5 px-4.5 py-3 rounded-2xl border border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900 transition-all cursor-pointer"
            >
              <Trash2 className="h-4 w-4" />
              <span>Clear Matrix</span>
            </button>
          </div>
        )}
      </div>

      {/* Main Grid */}
      <div className="flex-grow flex flex-col justify-center h-full">
        {/* Loading details state */}
        {loadingDetails && (
          <div className="py-24 text-center space-y-4">
            <Loader2 className="h-10 w-10 animate-spin text-[#4b41e1] mx-auto" />
            <p className="text-sm font-semibold text-slate-500">Generating comparative analysis...</p>
          </div>
        )}

        {/* Comparison grid results */}
        {!loadingDetails && compareList.length >= 2 && collegesDetails.length > 0 && (
          <div className="space-y-4">
            <ComparisonTable colleges={collegesDetails} />
            
            {/* Legend info */}
            <div className="flex items-center space-x-2 text-xs text-slate-500 font-semibold p-4 border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl bg-white/50 dark:bg-slate-900/50">
              <Sparkles className="h-4 w-4 text-emerald-500" />
              <span>Green highlights represent the best values among the compared institutions for that specific parameter.</span>
            </div>
          </div>
        )}

        {/* Minimum 2 colleges alert */}
        {!loadingDetails && compareList.length === 1 && (
          <div className="max-w-md mx-auto my-auto text-center space-y-4">
            <div className="p-3.5 bg-amber-50 dark:bg-amber-950/20 border border-amber-200/50 dark:border-amber-900/30 rounded-full w-fit mx-auto text-amber-500">
              <AlertCircle className="h-6 w-6" />
            </div>
            <h3 className="font-bold text-lg text-slate-800 dark:text-slate-100">Select another college</h3>
            <p className="text-sm text-slate-500 max-w-sm">
              You have selected "{compareList[0].name}". Go back to exploration and check another college to compare side-by-side.
            </p>
            <Link
              href="/colleges"
              className="inline-block px-5 py-3 rounded-2xl text-xs font-bold bg-[#4b41e1] hover:bg-[#382fcc] text-white shadow-md shadow-[#4b41e1]/20 transition-all"
            >
              Discover Colleges
            </Link>
          </div>
        )}

        {/* Empty State */}
        {!loadingDetails && compareList.length === 0 && (
          <div className="my-auto py-12">
            <EmptyState
              icon={BarChart3}
              title="Comparison Matrix is Empty"
              description="Analyze fees, rankings, package deals, and placement ratios for up to 3 colleges side-by-side. Go back and toggle Compare on colleges."
              actionLabel="Discover Colleges to Compare"
              actionHref="/colleges"
            />
          </div>
        )}
      </div>

      {/* Save Comparison Modal Dialog */}
      {showSaveModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-2xl max-w-md w-full space-y-4.5 animate-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <h3 className="font-bold text-base text-slate-850 dark:text-slate-100">Save Comparison History</h3>
              <button
                onClick={() => setShowSaveModal(false)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                Cancel
              </button>
            </div>

            {saveError && (
              <p className="text-xs font-bold text-red-500">{saveError}</p>
            )}

            {saveSuccess && (
              <p className="text-xs font-bold text-emerald-600">{saveSuccess}</p>
            )}

            <form onSubmit={handleSaveComparison} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-400 block">Give it a Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. B.Tech CS Pune Comparison"
                  value={comparisonName}
                  onChange={(e) => setComparisonName(e.target.value)}
                  className="w-full p-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm focus:outline-none focus:border-[#4b41e1] text-slate-850 dark:text-slate-100"
                />
              </div>

              <button
                type="submit"
                disabled={saveComparisonMutation.isPending}
                className="w-full py-3 bg-[#4b41e1] hover:bg-[#382fcc] disabled:bg-slate-400 text-white rounded-xl font-bold text-xs shadow-md shadow-[#4b41e1]/10 flex items-center justify-center space-x-1.5 cursor-pointer"
              >
                {saveComparisonMutation.isPending ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Saving...</span>
                  </>
                ) : (
                  <span>Save Comparison</span>
                )}
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
