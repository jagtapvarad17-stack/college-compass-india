'use client';

import React, { useEffect, useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useColleges } from '@/hooks/useColleges';
import FilterSidebar from '@/components/ui/FilterSidebar';
import CollegeCard from '@/components/ui/CollegeCard';
import Pagination from '@/components/ui/Pagination';
import EmptyState from '@/components/ui/EmptyState';
import SearchAutocomplete from '@/components/ui/SearchAutocomplete';
import { Search, Loader2, SlidersHorizontal, BookOpen } from 'lucide-react';
import { useSavedColleges } from '@/hooks/useSaved';

function CollegesListingPageInner() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Extract query params
  const q = searchParams.get('q') || '';
  const state = searchParams.get('state') || '';
  const city = searchParams.get('city') || '';
  const course = searchParams.get('course') || '';
  const minFees = searchParams.get('minFees') || '';
  const maxFees = searchParams.get('maxFees') || '';
  const minRating = searchParams.get('minRating') || '';
  const sortBy = searchParams.get('sortBy') || '';
  const page = parseInt(searchParams.get('page') || '1', 10);

  // Mobile filters toggle
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Sync state with url params
  const [filters, setFilters] = useState({
    state,
    city,
    course,
    minFees,
    maxFees,
    minRating,
    sortBy,
  });

  useEffect(() => {
    setFilters({
      state,
      city,
      course,
      minFees,
      maxFees,
      minRating,
      sortBy,
    });
  }, [state, city, course, minFees, maxFees, minRating, sortBy]);

  // Fetch colleges list using React Query hook
  const { data, isLoading, error } = useColleges({
    q,
    state: filters.state,
    city: filters.city,
    course: filters.course,
    minFees: filters.minFees ? parseInt(filters.minFees, 10) : undefined,
    maxFees: filters.maxFees ? parseInt(filters.maxFees, 10) : undefined,
    minRating: filters.minRating ? parseFloat(filters.minRating) : undefined,
    sortBy: filters.sortBy,
    page,
    limit: 12,
  });

  // Fetch user saved colleges to show correct heart icon states
  const { data: savedData } = useSavedColleges();
  const savedCollegeIds = new Set(
    (savedData?.savedColleges || []).map((sc: any) => sc.collegeId)
  );

  const updateFilters = (newParams: Record<string, string>) => {
    const nextParams = new URLSearchParams(searchParams.toString());
    
    // Reset to page 1 on filter change
    nextParams.set('page', '1');

    Object.entries(newParams).forEach(([key, val]) => {
      if (val) {
        nextParams.set(key, val);
      } else {
        nextParams.delete(key);
      }
    });

    router.push(`/colleges?${nextParams.toString()}`);
  };

  const handleFilterChange = (name: string, value: string) => {
    updateFilters({ [name]: value });
  };

  const handleResetFilters = () => {
    router.push('/colleges');
  };

  const handlePageChange = (newPage: number) => {
    const nextParams = new URLSearchParams(searchParams.toString());
    nextParams.set('page', String(newPage));
    router.push(`/colleges?${nextParams.toString()}`);
  };

  const colleges = data?.colleges || [];
  const pagination = data?.pagination || { totalPages: 1 };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 font-body flex-grow flex flex-col">
      
      {/* Search Header area */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 p-6 rounded-3xl shadow-sm">
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-extrabold font-display text-slate-800 dark:text-slate-100">
            Discover Institutions
          </h1>
          <p className="text-sm text-slate-500">
            Showing verified colleges, ranking, average fees structure, and student packages.
          </p>
        </div>
        
        <div className="flex items-center space-x-2 md:w-1/2">
          <SearchAutocomplete placeholder="Search by name, city, state..." className="shadow-none" />
          
          {/* Mobile filter button */}
          <button
            onClick={() => setShowMobileFilters(!showMobileFilters)}
            className="md:hidden p-3 border border-slate-200 dark:border-slate-800 rounded-xl bg-slate-50 dark:bg-slate-900 hover:bg-slate-100 text-slate-700 dark:text-slate-350"
            title="Toggle filters"
          >
            <SlidersHorizontal className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Main content grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 items-start flex-grow">
        
        {/* Sidebar Filters - Desktop */}
        <div className="hidden md:block md:col-span-1">
          <FilterSidebar
            filters={filters}
            onFilterChange={handleFilterChange}
            onReset={handleResetFilters}
          />
        </div>

        {/* Sidebar Filters - Mobile Drawer */}
        {showMobileFilters && (
          <div className="fixed inset-0 z-50 md:hidden bg-slate-950/60 backdrop-blur-sm flex justify-end">
            <div className="w-80 h-full bg-white dark:bg-slate-900 p-6 shadow-2xl overflow-y-auto animate-in slide-in-from-right duration-250">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold text-lg text-slate-850 dark:text-slate-100">Filters</h3>
                <button
                  onClick={() => setShowMobileFilters(false)}
                  className="p-1 rounded-lg border border-slate-100 hover:bg-slate-50 text-slate-500"
                >
                  Close
                </button>
              </div>
              <FilterSidebar
                filters={filters}
                onFilterChange={(name, val) => {
                  handleFilterChange(name, val);
                  setShowMobileFilters(false);
                }}
                onReset={() => {
                  handleResetFilters();
                  setShowMobileFilters(false);
                }}
              />
            </div>
          </div>
        )}

        {/* Colleges Grid */}
        <div className="md:col-span-3 flex flex-col flex-grow h-full">
          
          {/* Loading Skeletons */}
          {isLoading && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 flex-grow">
              {[...Array(6)].map((_, i) => (
                <div
                  key={i}
                  className="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-2xl p-5 h-[340px] flex flex-col space-y-4 animate-pulse"
                >
                  <div className="h-44 bg-slate-100 dark:bg-slate-800 rounded-xl" />
                  <div className="h-4 bg-slate-100 dark:bg-slate-800 rounded w-1/3" />
                  <div className="h-5 bg-slate-100 dark:bg-slate-800 rounded w-3/4" />
                  <div className="h-px bg-slate-100 dark:bg-slate-800" />
                  <div className="grid grid-cols-2 gap-4 pt-1">
                    <div className="h-4 bg-slate-100 dark:bg-slate-800 rounded w-3/4" />
                    <div className="h-4 bg-slate-100 dark:bg-slate-800 rounded w-1/2" />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="text-center py-16">
              <p className="text-red-500 font-bold">Failed to load colleges. Please try again later.</p>
            </div>
          )}

          {/* College Results */}
          {!isLoading && !error && colleges.length > 0 && (
            <div className="flex flex-col flex-grow">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {colleges.map((college: any) => (
                  <CollegeCard
                    key={college.id}
                    college={college}
                    initiallySaved={savedCollegeIds.has(college.id)}
                  />
                ))}
              </div>
              
              {/* Pagination */}
              <Pagination
                page={page}
                totalPages={pagination.totalPages}
                onPageChange={handlePageChange}
              />
            </div>
          )}

          {/* Empty State */}
          {!isLoading && !error && colleges.length === 0 && (
            <div className="my-auto py-16">
              <EmptyState
                icon={BookOpen}
                title="No Colleges Found"
                description="We couldn't find any institutions matching your search terms or filters. Try adjusting your parameters or resetting filters."
                actionLabel="Reset All Filters"
                onClickAction={handleResetFilters}
              />
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

export default function CollegesListingPage() {
  return (
    <Suspense fallback={
      <div className="flex-grow flex items-center justify-center py-24">
        <div className="flex flex-col items-center space-y-4">
          <Loader2 className="h-10 w-10 animate-spin text-[#4b41e1]" />
          <p className="text-sm font-semibold text-slate-500">Loading discovery panel...</p>
        </div>
      </div>
    }>
      <CollegesListingPageInner />
    </Suspense>
  );
}
