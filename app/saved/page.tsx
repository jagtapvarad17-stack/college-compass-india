'use client';

import React from 'react';
import { useSavedColleges } from '@/hooks/useSaved';
import CollegeCard from '@/components/ui/CollegeCard';
import EmptyState from '@/components/ui/EmptyState';
import { Heart, Compass, Loader2 } from 'lucide-react';

export default function SavedCollegesPage() {
  const { data, isLoading, error } = useSavedColleges();
  const savedColleges = data?.savedColleges || [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 font-body flex-grow flex flex-col">
      {/* Header */}
      <div className="space-y-1 mb-8 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 p-6 rounded-3xl shadow-sm">
        <h1 className="text-2xl sm:text-3xl font-extrabold font-display text-slate-800 dark:text-slate-100 flex items-center space-x-2">
          <Heart className="h-7 w-7 text-rose-500 fill-rose-550/10" />
          <span>My Favorite Colleges</span>
        </h1>
        <p className="text-sm text-slate-500">
          Manage your saved institutions, check comparative metrics, and select items for compare tray.
        </p>
      </div>

      {/* Grid Content */}
      <div className="flex-grow flex flex-col justify-center h-full">
        {isLoading && (
          <div className="py-24 text-center space-y-4">
            <Loader2 className="h-10 w-10 animate-spin text-[#4b41e1] mx-auto" />
            <p className="text-sm font-semibold text-slate-500">Fetching saved colleges list...</p>
          </div>
        )}

        {error && (
          <div className="text-center py-12">
            <p className="text-red-500 font-bold">Failed to load saved colleges. Please try again later.</p>
          </div>
        )}

        {!isLoading && !error && savedColleges.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {savedColleges.map((saved: any) => (
              <CollegeCard
                key={saved.id}
                college={saved.college}
                initiallySaved={true}
              />
            ))}
          </div>
        )}

        {!isLoading && !error && savedColleges.length === 0 && (
          <div className="my-auto py-12">
            <EmptyState
              icon={Heart}
              title="No Favorites Saved Yet"
              description="Save colleges you are interested in during discovery to build a favorites list and easily access them later."
              actionLabel="Explore Colleges"
              actionHref="/colleges"
            />
          </div>
        )}
      </div>

    </div>
  );
}
