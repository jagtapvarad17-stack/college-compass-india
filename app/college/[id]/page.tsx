'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { useCollege, useRecommendedColleges } from '@/hooks/useColleges';
import { useToggleSave, useSavedColleges } from '@/hooks/useSaved';
import { useAuthContext } from '@/context/AuthContext';
import { useCompareContext } from '@/context/CompareContext';
import { exportCollegeDetailPDF } from '@/lib/pdfExport';
import ReviewCard from '@/components/ui/ReviewCard';
import StarRating from '@/components/ui/StarRating';
import EmptyState from '@/components/ui/EmptyState';
import {
  Building2, MapPin, Award, ShieldCheck, Download, Heart, CheckSquare, Square,
  Briefcase, IndianRupee, Star, GraduationCap, Wifi, Library, Landmark, Award as AwardIcon, CheckCircle2, Loader2, Sparkles
} from 'lucide-react';

export default function CollegeDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const router = useRouter();

  const { user } = useAuthContext();
  const { addToCompare, removeFromCompare, isInCompare } = useCompareContext();
  const { data: collegeData, isLoading, error, refetch } = useCollege(id);
  const { data: recommendedData } = useRecommendedColleges();
  const { data: savedData } = useSavedColleges();
  const toggleSaveMutation = useToggleSave();

  const [activeTab, setActiveTab] = useState<'overview' | 'courses' | 'placements' | 'reviews'>('overview');
  
  // Review posting form state
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);
  const [reviewError, setReviewError] = useState('');
  const [reviewSuccess, setReviewSuccess] = useState('');

  const college = collegeData?.college;
  const recommendedColleges = (recommendedData?.colleges || []).filter((c: any) => c.id !== id).slice(0, 3);
  const isSaved = (savedData?.savedColleges || []).some((sc: any) => sc.collegeId === id);
  const selectedForCompare = isInCompare(id);

  if (isLoading) {
    return (
      <div className="flex-grow flex items-center justify-center py-24">
        <div className="flex flex-col items-center space-y-4">
          <Loader2 className="h-10 w-10 animate-spin text-[#4b41e1]" />
          <p className="text-sm font-semibold text-slate-500">Loading institution details...</p>
        </div>
      </div>
    );
  }

  if (error || !college) {
    return (
      <div className="flex-grow flex items-center justify-center py-24">
        <EmptyState
          title="College Not Found"
          description="We couldn't retrieve details for this institution. It might have been deleted or the URL is incorrect."
          actionLabel="Return to Explore"
          actionHref="/colleges"
        />
      </div>
    );
  }

  const handleSaveToggle = async () => {
    if (!user) {
      router.push(`/login?callbackUrl=/college/${id}`);
      return;
    }
    try {
      await toggleSaveMutation.mutateAsync(id);
    } catch (err) {
      console.error('Failed to toggle save state:', err);
    }
  };

  const handleCompareToggle = () => {
    if (selectedForCompare) {
      removeFromCompare(id);
    } else {
      const added = addToCompare({
        id: college.id,
        name: college.name,
        image: college.image,
        city: college.city,
        state: college.state,
        fees: college.fees,
        rating: college.rating,
      });
      if (!added) {
        alert('You can compare a maximum of 3 colleges.');
      }
    }
  };

  const handleExportPDF = () => {
    exportCollegeDetailPDF(college);
  };

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setReviewError('');
    setReviewSuccess('');
    
    if (reviewComment.length < 10) {
      setReviewError('Review comment must be at least 10 characters long');
      return;
    }

    setSubmittingReview(true);

    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          collegeId: id,
          rating: reviewRating,
          comment: reviewComment,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || 'Failed to submit review');
      }

      setReviewSuccess('Review posted successfully!');
      setReviewComment('');
      setReviewRating(5);
      refetch(); // Reload college details to show new review and updated average rating
    } catch (err: any) {
      setReviewError(err.message);
    } finally {
      setSubmittingReview(false);
    }
  };

  const handleReviewDelete = async (reviewId: string) => {
    if (!confirm('Are you sure you want to delete your review?')) return;

    try {
      const res = await fetch(`/api/reviews/${reviewId}`, {
        method: 'DELETE',
      });
      if (!res.ok) throw new Error('Failed to delete review');
      refetch();
    } catch (err) {
      console.error('Failed to delete review:', err);
    }
  };

  // Facility icon selector
  const renderFacilityIcon = (facility: string) => {
    const f = facility.toLowerCase();
    if (f.includes('wifi') || f.includes('internet')) return <Wifi className="h-4 w-4" />;
    if (f.includes('library') || f.includes('book')) return <Library className="h-4 w-4" />;
    if (f.includes('hostel') || f.includes('housing')) return <Building2 className="h-4 w-4" />;
    if (f.includes('sports') || f.includes('gym')) return <GraduationCap className="h-4 w-4" />;
    if (f.includes('lab') || f.includes('research')) return <Landmark className="h-4 w-4" />;
    return <CheckCircle2 className="h-4 w-4 text-emerald-500" />;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 font-body">
      
      {/* ─── College Header Banner ───────────────────────────────── */}
      <div className="relative rounded-3xl overflow-hidden bg-[#131b2e] shadow-xl text-white mb-8">
        {/* Banner Background Image */}
        <div className="absolute inset-0 opacity-40">
          <img
            src={college.image}
            alt={college.name}
            className="w-full h-full object-cover filter blur-[2px]"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#131b2e] via-[#131b2e]/60 to-transparent" />

        {/* Content Overlay */}
        <div className="relative p-6 sm:p-8 lg:p-10 flex flex-col md:flex-row md:items-end justify-between gap-6 z-10">
          
          {/* Title and Details */}
          <div className="space-y-4">
            {/* Accreditation Badges */}
            <div className="flex flex-wrap gap-2">
              {college.nirfRanking && (
                <span className="flex items-center space-x-1 px-3 py-1 rounded-xl bg-amber-400 text-slate-950 font-bold text-xs">
                  <AwardIcon className="h-3.5 w-3.5 fill-current" />
                  <span>NIRF Ranking #{college.nirfRanking}</span>
                </span>
              )}
              {college.naacGrade && (
                <span className="px-3 py-1 rounded-xl bg-[#4b41e1] text-white font-bold text-xs border border-white/10">
                  NAAC {college.naacGrade} accredited
                </span>
              )}
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display leading-tight">
              {college.name}
            </h1>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-300">
              <span className="flex items-center">
                <MapPin className="h-4.5 w-4.5 mr-1.5 text-[#4b41e1]" />
                {college.city}, {college.state}
              </span>
              <span className="h-4 w-px bg-slate-700 hidden sm:inline" />
              <span className="flex items-center space-x-1.5">
                <StarRating rating={college.rating} size={15} />
                <span className="text-xs text-slate-400">({college.reviews.length} Student reviews)</span>
              </span>
            </div>
          </div>

          {/* Quick Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 md:self-end">
            <button
              onClick={handleSaveToggle}
              className={`flex items-center space-x-2 px-5 py-3 rounded-2xl font-semibold text-xs shadow-md transition-all ${
                isSaved
                  ? 'bg-rose-500 text-white shadow-rose-500/20'
                  : 'bg-white/10 text-white hover:bg-white/20 border border-white/10'
              }`}
            >
              <Heart className={`h-4.5 w-4.5 ${isSaved ? 'fill-current' : ''}`} />
              <span>{isSaved ? 'Favorited' : 'Save College'}</span>
            </button>

            <button
              onClick={handleCompareToggle}
              className={`flex items-center space-x-2 px-5 py-3 rounded-2xl font-semibold text-xs shadow-md transition-all ${
                selectedForCompare
                  ? 'bg-[#4b41e1] text-white'
                  : 'bg-white/10 text-white hover:bg-white/20 border border-white/10'
              }`}
            >
              {selectedForCompare ? (
                <>
                  <CheckSquare className="h-4.5 w-4.5" />
                  <span>Added to Compare</span>
                </>
              ) : (
                <>
                  <Square className="h-4.5 w-4.5" />
                  <span>Add to Compare</span>
                </>
              )}
            </button>

            <button
              onClick={handleExportPDF}
              className="flex items-center space-x-2 px-5 py-3 rounded-2xl font-semibold text-xs bg-emerald-500 hover:bg-emerald-600 text-white shadow-md shadow-emerald-500/20 transition-all"
            >
              <Download className="h-4.5 w-4.5" />
              <span>Download PDF Info</span>
            </button>
          </div>

        </div>
      </div>

      {/* ─── Two Column Layout ──────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Left Column: Tabbed Content (3/4 Width) */}
        <div className="lg:col-span-3 space-y-8">
          
          {/* Tab Navigation */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 rounded-2xl p-2 flex space-x-1.5 shadow-sm">
            {(['overview', 'courses', 'placements', 'reviews'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 py-3.5 px-4 rounded-xl text-xs sm:text-sm font-bold capitalize transition-all duration-200 cursor-pointer ${
                  activeTab === tab
                    ? 'bg-[#4b41e1] text-white shadow-md shadow-[#4b41e1]/25'
                    : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Tab Content Panels */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 rounded-3xl p-6 sm:p-8 shadow-sm">
            
            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <div className="space-y-8">
                {/* description */}
                <div className="space-y-3">
                  <h3 className="text-lg font-bold text-slate-850 dark:text-slate-100 font-display">Institution Overview</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-350 leading-relaxed font-body whitespace-pre-line">
                    {college.description}
                  </p>
                </div>

                {/* Facilities */}
                <div className="space-y-4">
                  <h3 className="text-lg font-bold text-slate-850 dark:text-slate-100 font-display">Campus Facilities</h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {college.facilities.map((fac: string) => (
                      <div
                        key={fac}
                        className="flex items-center space-x-3 p-3.5 rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50"
                      >
                        <div className="p-1.5 bg-[#4b41e1]/10 rounded-lg text-[#4b41e1]">
                          {renderFacilityIcon(fac)}
                        </div>
                        <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">{fac}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Courses & Fees Tab */}
            {activeTab === 'courses' && (
              <div className="space-y-6">
                <h3 className="text-lg font-bold text-slate-850 dark:text-slate-100 font-display">Available Courses & Fees</h3>
                
                {college.courses && college.courses.length > 0 ? (
                  <div className="overflow-x-auto border border-slate-200/60 dark:border-slate-800/60 rounded-2xl">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-slate-50 dark:bg-slate-800/50 text-xs font-bold text-slate-500 uppercase border-b border-slate-250/20">
                          <th className="p-4">Course stream</th>
                          <th className="p-4">Duration</th>
                          <th className="p-4 text-right">Annual Fees</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-105/5 text-sm">
                        {college.courses.map((course: any) => (
                          <tr key={course.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/20">
                            <td className="p-4 font-bold text-slate-850 dark:text-slate-100">{course.courseName}</td>
                            <td className="p-4 text-slate-500">{course.duration}</td>
                            <td className="p-4 text-right font-extrabold text-slate-800 dark:text-slate-200">
                              ₹ {course.fees.toLocaleString('en-IN')}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <p className="text-sm text-slate-500">No course data available for this institution.</p>
                )}
              </div>
            )}

            {/* Placements Tab */}
            {activeTab === 'placements' && (
              <div className="space-y-8">
                <h3 className="text-lg font-bold text-slate-850 dark:text-slate-100 font-display">Placements Statistics</h3>
                
                {/* Package grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  {/* Average Package */}
                  <div className="p-6 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-150/20 text-center space-y-2">
                    <Briefcase className="h-6 w-6 text-[#4b41e1] mx-auto" />
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Average CTC Package</span>
                    <span className="text-2xl font-extrabold text-slate-800 dark:text-white font-display">
                      {college.averagePackage} <span className="text-xs font-semibold text-slate-550">LPA</span>
                    </span>
                  </div>

                  {/* Highest Package */}
                  <div className="p-6 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-150/20 text-center space-y-2">
                    <Sparkles className="h-6 w-6 text-amber-500 mx-auto" />
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Highest CTC Package</span>
                    <span className="text-2xl font-extrabold text-slate-800 dark:text-white font-display">
                      {college.highestPackage} <span className="text-xs font-semibold text-slate-550">LPA</span>
                    </span>
                  </div>

                  {/* Placement rate */}
                  <div className="p-6 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-150/20 text-center space-y-2">
                    <ShieldCheck className="h-6 w-6 text-emerald-500 mx-auto" />
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Placement rate</span>
                    <span className="text-2xl font-extrabold text-slate-800 dark:text-white font-display">
                      {college.placementPercentage}%
                    </span>
                  </div>
                </div>

                {/* Progress bars visual placements rate */}
                <div className="space-y-4">
                  <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200">Placement Record Analysis</h4>
                  <div className="space-y-3.5">
                    <div>
                      <div className="flex justify-between text-xs text-slate-500 font-semibold mb-1">
                        <span>Placement Success Rate</span>
                        <span>{college.placementPercentage}%</span>
                      </div>
                      <div className="w-full h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-emerald-500 rounded-full"
                          style={{ width: `${college.placementPercentage}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            )}

            {/* Reviews Tab */}
            {activeTab === 'reviews' && (
              <div className="space-y-8">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-slate-850 dark:text-slate-100 font-display">
                    Reviews ({college.reviews.length})
                  </h3>
                  <div className="flex items-center space-x-1.5">
                    <span className="text-sm font-bold text-slate-800 dark:text-slate-200">Avg Rating:</span>
                    <StarRating rating={college.rating} size={15} />
                  </div>
                </div>

                {/* Reviews List */}
                {college.reviews.length > 0 ? (
                  <div className="space-y-4">
                    {college.reviews.map((review: any) => (
                      <ReviewCard
                        key={review.id}
                        review={review}
                        currentUser={user}
                        onDelete={handleReviewDelete}
                      />
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-slate-500">No student reviews posted yet. Be the first to review!</p>
                )}

                {/* Post review Form */}
                <div className="pt-6 border-t border-slate-100 dark:border-slate-800">
                  {user ? (
                    <form onSubmit={handleReviewSubmit} className="space-y-4.5 bg-slate-50/50 dark:bg-slate-900/50 border border-slate-150/10 p-5 rounded-2xl">
                      <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200">Share Your Experience</h4>
                      
                      {reviewError && (
                        <p className="text-xs font-bold text-red-500">{reviewError}</p>
                      )}

                      {reviewSuccess && (
                        <p className="text-xs font-bold text-emerald-600">{reviewSuccess}</p>
                      )}

                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-400 block">Your Rating</label>
                        <StarRating rating={reviewRating} interactive onChange={setReviewRating} size={24} />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-400 block">Your Comment (Min 10 characters)</label>
                        <textarea
                          rows={4}
                          value={reviewComment}
                          onChange={(e) => setReviewComment(e.target.value)}
                          placeholder="Tell us about the campus facilities, hostel quality, placements, or academic workload..."
                          className="w-full p-3.5 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm focus:outline-none focus:border-[#4b41e1]"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={submittingReview}
                        className="px-5 py-3 bg-[#4b41e1] hover:bg-[#382fcc] disabled:bg-slate-400 text-white rounded-xl text-xs font-bold shadow-md shadow-[#4b41e1]/20 transition-all flex items-center space-x-1.5 cursor-pointer disabled:cursor-not-allowed"
                      >
                        {submittingReview ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" />
                            <span>Posting Review...</span>
                          </>
                        ) : (
                          <span>Post Student Review</span>
                        )}
                      </button>
                    </form>
                  ) : (
                    <div className="text-center p-6 border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl bg-slate-50/20">
                      <p className="text-sm text-slate-500 mb-3">You must be logged in to post reviews.</p>
                      <button
                        onClick={() => router.push(`/login?callbackUrl=/college/${id}`)}
                        className="px-4 py-2 border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-bold text-[#4b41e1] hover:bg-slate-50 dark:hover:bg-slate-850"
                      >
                        Log In to Review
                      </button>
                    </div>
                  )}
                </div>

              </div>
            )}

          </div>

        </div>

        {/* Right Column: Recommendations Sidebar (1/4 Width) */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 rounded-3xl p-5 shadow-sm">
            <h3 className="text-sm font-bold font-display uppercase tracking-wider text-slate-400 mb-4 flex items-center space-x-1.5">
              <Sparkles className="h-4 w-4 text-amber-500 fill-amber-500/20" />
              <span>Recommended for You</span>
            </h3>

            {recommendedColleges.length > 0 ? (
              <div className="space-y-4">
                {recommendedColleges.map((rec: any) => (
                  <div
                    key={rec.id}
                    className="group border border-slate-100 dark:border-slate-800 rounded-2xl overflow-hidden hover:shadow-md transition-shadow relative"
                  >
                    <div className="h-24 w-full bg-slate-100 relative">
                      <img src={rec.image} alt={rec.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="p-3.5 space-y-1.5">
                      <h4 className="text-xs font-bold text-slate-800 dark:text-slate-100 line-clamp-1 group-hover:text-[#4b41e1] transition-colors">
                        {rec.name}
                      </h4>
                      <div className="flex items-center text-[10px] text-slate-450">
                        <MapPin className="h-3 w-3 mr-1" />
                        <span>{rec.city}, {rec.state}</span>
                      </div>
                      
                      <div className="flex items-center justify-between pt-1 text-[10px] font-bold text-slate-650 dark:text-slate-350">
                        <span>CTC: {rec.averagePackage} LPA</span>
                        <Link
                          href={`/college/${rec.id}`}
                          className="text-[#4b41e1] hover:underline"
                        >
                          View Info
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-slate-500">No other recommendations available.</p>
            )}
          </div>
        </div>

      </div>

    </div>
  );
}
