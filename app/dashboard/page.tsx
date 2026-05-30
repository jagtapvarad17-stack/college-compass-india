'use client';

import React from 'react';
import { useAuthContext } from '@/context/AuthContext';
import { useSavedColleges } from '@/hooks/useSaved';
import { useComparisons } from '@/hooks/useComparisons';
import { useRecentlyViewed } from '@/hooks/useRecentlyViewed';
import { useRecommendedColleges } from '@/hooks/useColleges';
import CollegeCard from '@/components/ui/CollegeCard';
import EmptyState from '@/components/ui/EmptyState';
import {
  User, LayoutDashboard, Heart, BarChart3, Clock, Sparkles, Calendar,
  Building, GraduationCap, FileText, ArrowRight, MapPin, Compass
} from 'lucide-react';
import Link from 'next/link';

export default function StudentDashboardPage() {
  const { user } = useAuthContext();
  const { data: savedData } = useSavedColleges();
  const { data: comparisonsData } = useComparisons();
  const { data: recentlyViewedData } = useRecentlyViewed();
  const { data: recommendedData } = useRecommendedColleges();

  const savedCount = savedData?.savedColleges?.length || 0;
  const comparisonsCount = comparisonsData?.comparisons?.length || 0;
  const recentlyViewed = recentlyViewedData?.recentlyViewed || [];
  const recommendedColleges = recommendedData?.colleges || [];

  const formattedJoinDate = user
    ? new Date(user.createdAt).toLocaleDateString('en-IN', {
        month: 'long',
        year: 'numeric',
      })
    : '';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 font-body space-y-10 flex-grow">
      
      {/* ─── Profile & Intro Header ────────────────────────────── */}
      <div className="bg-[#131b2e] rounded-3xl p-6 sm:p-8 lg:p-10 relative overflow-hidden text-white shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(75,65,225,0.22),transparent_40%)]" />
        
        <div className="flex items-center space-x-4.5 z-10">
          <div className="w-16 h-16 bg-[#4b41e1]/20 text-[#4b41e1] border border-[#4b41e1]/30 rounded-2xl flex items-center justify-center font-bold text-2xl">
            {user?.name.charAt(0).toUpperCase()}
          </div>
          <div className="space-y-1">
            <h1 className="text-2xl sm:text-3xl font-extrabold font-display leading-tight">{user?.name}</h1>
            <p className="text-sm text-slate-350">{user?.email}</p>
          </div>
        </div>

        <div className="z-10 flex items-center space-x-1 text-xs text-slate-400 font-bold uppercase tracking-wider bg-white/5 border border-white/10 px-4 py-2.5 rounded-2xl">
          <Calendar className="h-4 w-4 text-[#4b41e1] mr-1" />
          <span>Student since {formattedJoinDate}</span>
        </div>
      </div>

      {/* ─── Stats Row ─────────────────────────────────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {/* Saved count */}
        <Link href="/saved" className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 rounded-3xl p-6 shadow-sm hover:shadow-md transition-all flex items-center space-x-4">
          <div className="p-3.5 bg-rose-500/10 text-rose-500 rounded-2xl">
            <Heart className="h-6 w-6 fill-rose-500/10" />
          </div>
          <div>
            <span className="text-2xl font-extrabold text-slate-850 dark:text-slate-100 font-display block">{savedCount}</span>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Saved Favorites</span>
          </div>
        </Link>

        {/* Comparisons count */}
        <Link href="/saved-comparisons" className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 rounded-3xl p-6 shadow-sm hover:shadow-md transition-all flex items-center space-x-4">
          <div className="p-3.5 bg-[#4b41e1]/10 text-[#4b41e1] rounded-2xl">
            <BarChart3 className="h-6 w-6" />
          </div>
          <div>
            <span className="text-2xl font-extrabold text-slate-850 dark:text-slate-100 font-display block">{comparisonsCount}</span>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Saved Comparisons</span>
          </div>
        </Link>

        {/* Recently viewed count */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 rounded-3xl p-6 shadow-sm flex items-center space-x-4">
          <div className="p-3.5 bg-sky-500/10 text-sky-500 rounded-2xl">
            <Clock className="h-6 w-6" />
          </div>
          <div>
            <span className="text-2xl font-extrabold text-slate-850 dark:text-slate-100 font-display block">{recentlyViewed.length}</span>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Recently Viewed</span>
          </div>
        </div>
      </div>

      {/* ─── Recommended Colleges Row ──────────────────────────── */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold font-display text-slate-800 dark:text-slate-100 flex items-center space-x-2">
            <Sparkles className="h-5 w-5 text-amber-500 fill-amber-500/15" />
            <span>Recommended Colleges For You</span>
          </h2>
          <Link href="/colleges" className="text-xs font-bold text-[#4b41e1] hover:underline flex items-center space-x-1">
            <span>Explore More</span>
            <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
        
        {recommendedColleges.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {recommendedColleges.slice(0, 3).map((college: any) => (
              <CollegeCard key={college.id} college={college} />
            ))}
          </div>
        ) : (
          <p className="text-sm text-slate-500">Explore colleges to generate recommendations.</p>
        )}
      </div>

      {/* ─── Recently Viewed & Saved Comparisons Grid ──────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Recently Viewed Colleges */}
        <div className="space-y-4 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 p-6 rounded-3xl shadow-sm">
          <h2 className="text-lg font-bold font-display text-slate-800 dark:text-slate-100 flex items-center space-x-2 mb-4">
            <Clock className="h-4.5 w-4.5 text-sky-500" />
            <span>Recently Viewed Colleges</span>
          </h2>

          {recentlyViewed.length > 0 ? (
            <div className="space-y-4.5 max-h-[400px] overflow-y-auto pr-1">
              {recentlyViewed.map((rv: any) => {
                const viewDate = new Date(rv.viewedAt).toLocaleDateString('en-IN', {
                  day: 'numeric',
                  month: 'short',
                  hour: '2-digit',
                  minute: '2-digit',
                });

                return (
                  <div
                    key={rv.id}
                    className="flex items-center justify-between p-3.5 border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/20 rounded-2xl group hover:border-[#4b41e1]/25 transition-colors"
                  >
                    <div className="flex items-center space-x-3.5 min-w-0">
                      <div className="w-12 h-12 bg-slate-100 dark:bg-slate-850 rounded-xl overflow-hidden flex-shrink-0">
                        <img src={rv.college.image} alt={rv.college.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="min-w-0">
                        <Link href={`/college/${rv.college.id}`} className="font-bold text-sm text-slate-800 dark:text-slate-100 group-hover:text-[#4b41e1] line-clamp-1">
                          {rv.college.name}
                        </Link>
                        <div className="flex items-center text-[10px] text-slate-400 font-semibold mt-0.5">
                          <MapPin className="h-3 w-3 mr-0.5" />
                          <span>{rv.college.city}, {rv.college.state}</span>
                        </div>
                      </div>
                    </div>
                    
                    <span className="text-[10px] font-bold text-slate-400 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 px-2 py-1 rounded-lg">
                      {viewDate}
                    </span>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="py-12 text-center">
              <Compass className="h-8 w-8 text-slate-300 mx-auto mb-2" />
              <p className="text-xs text-slate-400">Your viewing history is currently empty.</p>
              <Link href="/colleges" className="text-xs font-bold text-[#4b41e1] hover:underline mt-1.5 inline-block">
                Start Browsing
              </Link>
            </div>
          )}
        </div>

        {/* Saved Comparisons History list */}
        <div className="space-y-4 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 p-6 rounded-3xl shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold font-display text-slate-800 dark:text-slate-100 flex items-center space-x-2">
              <BarChart3 className="h-4.5 w-4.5 text-[#4b41e1]" />
              <span>Saved Comparisons</span>
            </h2>
            {comparisonsCount > 0 && (
              <Link href="/saved-comparisons" className="text-xs font-bold text-[#4b41e1] hover:underline">
                View All
              </Link>
            )}
          </div>

          {comparisonsCount > 0 ? (
            <div className="space-y-4 max-h-[400px] overflow-y-auto pr-1">
              {(comparisonsData?.comparisons || []).slice(0, 4).map((comp: any) => {
                const dateStr = new Date(comp.createdAt).toLocaleDateString('en-IN', {
                  day: 'numeric',
                  month: 'short',
                });

                return (
                  <div
                    key={comp.id}
                    className="p-3.5 border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/20 rounded-2xl space-y-3"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-bold text-sm text-slate-800 dark:text-slate-100">{comp.comparisonName}</h4>
                        <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block mt-0.5">Saved {dateStr}</span>
                      </div>
                      <Link
                        href={`/compare/shared/${comp.shareToken}`}
                        target="_blank"
                        className="text-[10px] font-bold text-[#4b41e1] hover:underline flex items-center"
                      >
                        Public Link
                      </Link>
                    </div>

                    <div className="flex flex-wrap gap-1">
                      {comp.colleges.map((cc: any) => (
                        <span key={cc.id} className="text-[10px] bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 text-slate-600 dark:text-slate-400 px-2 py-0.5 rounded-lg font-semibold">
                          {cc.college.name}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="py-12 text-center">
              <FileText className="h-8 w-8 text-slate-300 mx-auto mb-2" />
              <p className="text-xs text-slate-400">No saved comparison history found.</p>
              <Link href="/compare" className="text-xs font-bold text-[#4b41e1] hover:underline mt-1.5 inline-block">
                Create Comparison
              </Link>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
