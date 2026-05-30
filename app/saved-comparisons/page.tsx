'use client';

import React, { useState } from 'react';
import { useComparisons, useDeleteComparison, useRenameComparison } from '@/hooks/useComparisons';
import { useCompareContext } from '@/context/CompareContext';
import { useRouter } from 'next/navigation';
import EmptyState from '@/components/ui/EmptyState';
import { BarChart3, Trash2, Edit3, ExternalLink, Calendar, Copy, Check, Loader2, Save, X } from 'lucide-react';

export default function SavedComparisonsPage() {
  const router = useRouter();
  const { data, isLoading, error } = useComparisons();
  const deleteMutation = useDeleteComparison();
  const renameMutation = useRenameComparison();
  const { clearCompare, addToCompare } = useCompareContext();

  const comparisons = data?.comparisons || [];

  // Edit / Rename states
  const [editingId, setEditingId] = useState<string | null>(null);
  const [newName, setNewName] = useState('');

  // Share states
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this comparison history?')) return;
    try {
      await deleteMutation.mutateAsync(id);
    } catch (err) {
      console.error('Failed to delete comparison:', err);
    }
  };

  const handleStartRename = (id: string, currentName: string) => {
    setEditingId(id);
    setNewName(currentName);
  };

  const handleSaveRename = async (id: string) => {
    if (!newName.trim()) return;
    try {
      await renameMutation.mutateAsync({ id, comparisonName: newName.trim() });
      setEditingId(null);
    } catch (err) {
      console.error('Failed to rename comparison:', err);
    }
  };

  const handleReopen = (comparison: any) => {
    clearCompare();
    
    // Push each college into CompareContext
    comparison.colleges.forEach((cc: any) => {
      addToCompare({
        id: cc.college.id,
        name: cc.college.name,
        image: cc.college.image,
        city: cc.college.city,
        state: cc.college.state,
        fees: cc.college.fees,
        rating: cc.college.rating,
      });
    });

    router.push('/compare');
  };

  const handleCopyLink = (token: string, id: string) => {
    const shareUrl = `${window.location.origin}/compare/shared/${token}`;
    navigator.clipboard.writeText(shareUrl);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 3000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 font-body flex-grow flex flex-col">
      
      {/* Header */}
      <div className="space-y-1 mb-8 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 p-6 rounded-3xl shadow-sm">
        <h1 className="text-2xl sm:text-3xl font-extrabold font-display text-slate-800 dark:text-slate-100 flex items-center space-x-2">
          <BarChart3 className="h-7 w-7 text-[#4b41e1]" />
          <span>Saved Comparisons</span>
        </h1>
        <p className="text-sm text-slate-500">
          Reopen previously saved comparison grids, share links with friends, or rename histories.
        </p>
      </div>

      {/* List */}
      <div className="flex-grow flex flex-col justify-center h-full">
        {isLoading && (
          <div className="py-24 text-center space-y-4">
            <Loader2 className="h-10 w-10 animate-spin text-[#4b41e1] mx-auto" />
            <p className="text-sm font-semibold text-slate-500">Loading comparison records...</p>
          </div>
        )}

        {error && (
          <div className="text-center py-12">
            <p className="text-red-500 font-bold">Failed to load comparison history.</p>
          </div>
        )}

        {!isLoading && !error && comparisons.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {comparisons.map((comp: any) => {
              const formattedDate = new Date(comp.createdAt).toLocaleDateString('en-IN', {
                day: 'numeric',
                month: 'short',
                year: 'numeric',
              });

              const isEditing = editingId === comp.id;

              return (
                <div
                  key={comp.id}
                  className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/60 rounded-3xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    {/* Top Row: Title / Rename form */}
                    <div className="flex items-start justify-between">
                      {isEditing ? (
                        <div className="flex items-center space-x-2 w-full pr-4">
                          <input
                            type="text"
                            value={newName}
                            onChange={(e) => setNewName(e.target.value)}
                            className="flex-grow px-3 py-1.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl text-sm focus:outline-none"
                          />
                          <button
                            onClick={() => handleSaveRename(comp.id)}
                            className="p-2 bg-emerald-500 text-white rounded-xl hover:bg-emerald-600"
                            title="Save"
                          >
                            <Save className="h-3.5 w-3.5" />
                          </button>
                          <button
                            onClick={() => setEditingId(null)}
                            className="p-2 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl"
                            title="Cancel"
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ) : (
                        <div className="space-y-1">
                          <h3 className="text-base font-bold text-slate-800 dark:text-slate-100 font-display flex items-center group">
                            <span>{comp.comparisonName}</span>
                            <button
                              onClick={() => handleStartRename(comp.id, comp.comparisonName)}
                              className="ml-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-250 p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                              title="Rename Comparison"
                            >
                              <Edit3 className="h-3.5 w-3.5" />
                            </button>
                          </h3>
                          <div className="flex items-center text-[10px] text-slate-450 font-bold uppercase tracking-wider space-x-1">
                            <Calendar className="h-3.5 w-3.5 text-slate-400" />
                            <span>Saved on {formattedDate}</span>
                          </div>
                        </div>
                      )}

                      {!isEditing && (
                        <button
                          onClick={() => handleDelete(comp.id)}
                          className="text-slate-400 hover:text-red-500 p-1.5 rounded-xl hover:bg-red-50 dark:hover:bg-red-950/20 transition-all"
                          title="Delete comparison"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
                    </div>

                    {/* Colleges List */}
                    <div className="flex flex-wrap gap-2 pt-1">
                      {comp.colleges.map((cc: any) => (
                        <span
                          key={cc.id}
                          className="px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-850 text-xs font-semibold text-slate-700 dark:text-slate-350"
                        >
                          {cc.college.name}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="h-px bg-slate-100 dark:bg-slate-800/80 my-4" />

                  {/* Actions Row */}
                  <div className="flex items-center justify-between mt-auto">
                    <button
                      onClick={() => handleReopen(comp)}
                      className="flex items-center space-x-1.5 text-xs font-bold text-[#4b41e1] hover:underline"
                    >
                      <ExternalLink className="h-4 w-4" />
                      <span>Reopen Grid Matrix</span>
                    </button>

                    <button
                      onClick={() => handleCopyLink(comp.shareToken, comp.id)}
                      className={`flex items-center space-x-1.5 px-3 py-2 rounded-xl text-xs font-semibold border transition-all ${
                        copiedId === comp.id
                          ? 'border-emerald-500 bg-emerald-500/10 text-emerald-600'
                          : 'border-slate-200 dark:border-slate-800 text-slate-650 dark:text-slate-350 hover:bg-slate-50 dark:hover:bg-slate-950'
                      }`}
                    >
                      {copiedId === comp.id ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-555" />
                          <span>Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy Share Link</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {!isLoading && !error && comparisons.length === 0 && (
          <div className="my-auto py-12">
            <EmptyState
              icon={BarChart3}
              title="No Saved Comparisons"
              description="You haven't saved any comparison history yet. Add colleges to compare side-by-side, then save them with a title."
              actionLabel="Start Comparing"
              actionHref="/colleges"
            />
          </div>
        )}
      </div>

    </div>
  );
}
