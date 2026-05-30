'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Heart, CheckSquare, Square, Star, Award, GraduationCap, IndianRupee, MapPin } from 'lucide-react';
import { useCompareContext } from '@/context/CompareContext';
import { useToggleSave } from '@/hooks/useSaved';
import { useAuthContext } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import StarRating from './StarRating';

export interface CollegeCardProps {
  college: {
    id: string;
    name: string;
    image: string;
    city: string;
    state: string;
    fees: number;
    rating: number;
    nirfRanking?: number | null;
    naacGrade?: string | null;
    averagePackage: number;
    highestPackage: number;
  };
  initiallySaved?: boolean;
}

export default function CollegeCard({ college, initiallySaved = false }: CollegeCardProps) {
  const { user } = useAuthContext();
  const router = useRouter();
  const { addToCompare, removeFromCompare, isInCompare } = useCompareContext();
  const toggleSaveMutation = useToggleSave();
  const [isSaved, setIsSaved] = useState(initiallySaved);

  const selectedForCompare = isInCompare(college.id);

  const handleSaveToggle = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!user) {
      router.push(`/login?callbackUrl=/colleges`);
      return;
    }

    // Optimistic update
    setIsSaved(!isSaved);
    
    try {
      await toggleSaveMutation.mutateAsync(college.id);
    } catch (error) {
      // Revert if error
      setIsSaved(isSaved);
      console.error('Failed to toggle saved college:', error);
    }
  };

  const handleCompareToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (selectedForCompare) {
      removeFromCompare(college.id);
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

  return (
    <div className="group relative flex flex-col bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:shadow-[#4b41e1]/5 transition-all duration-300 transform hover:-translate-y-1">
      {/* Top Image area */}
      <div className="relative h-48 w-full overflow-hidden bg-slate-100">
        <img
          src={college.image}
          alt={college.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent" />

        {/* Floating Badges */}
        <div className="absolute top-3 left-3 flex flex-col space-y-1.5">
          {college.nirfRanking && (
            <span className="flex items-center space-x-1 px-2.5 py-1 rounded-lg text-[11px] font-bold bg-[#131b2e] text-white shadow-sm border border-slate-700/30">
              <Award className="h-3 w-3 text-amber-400" />
              <span>NIRF #{college.nirfRanking}</span>
            </span>
          )}
          {college.naacGrade && (
            <span className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-[#4b41e1] text-white shadow-sm">
              NAAC {college.naacGrade}
            </span>
          )}
        </div>

        {/* Favorite Icon */}
        <button
          onClick={handleSaveToggle}
          className={`absolute top-3 right-3 p-2 rounded-xl transition-all duration-200 backdrop-blur-md ${
            isSaved
              ? 'bg-rose-500 text-white shadow-md shadow-rose-500/20'
              : 'bg-white/90 text-slate-600 hover:text-rose-500 dark:bg-slate-950/80 dark:text-slate-400'
          }`}
          aria-label={isSaved ? "Unsave college" : "Save college"}
        >
          <Heart className={`h-4.5 w-4.5 ${isSaved ? 'fill-current' : ''}`} />
        </button>

        {/* Compare Checkbox */}
        <button
          onClick={handleCompareToggle}
          className={`absolute bottom-3 right-3 flex items-center space-x-1 px-2.5 py-1.5 rounded-lg text-[11px] font-bold shadow-md transition-all duration-200 backdrop-blur-md ${
            selectedForCompare
              ? 'bg-[#4b41e1] text-white'
              : 'bg-white/90 text-slate-800 hover:text-[#4b41e1] dark:bg-slate-950/80 dark:text-slate-200'
          }`}
        >
          {selectedForCompare ? (
            <>
              <CheckSquare className="h-3.5 w-3.5" />
              <span>Compared</span>
            </>
          ) : (
            <>
              <Square className="h-3.5 w-3.5" />
              <span>Compare</span>
            </>
          )}
        </button>
      </div>

      {/* College Info */}
      <div className="flex flex-col flex-grow p-5">
        <div className="flex items-start justify-between mb-1.5">
          <div className="flex items-center text-xs text-slate-500 dark:text-slate-400 font-medium">
            <MapPin className="h-3.5 w-3.5 text-slate-400 mr-1 flex-shrink-0" />
            <span>{college.city}, {college.state}</span>
          </div>
          <StarRating rating={college.rating} size={13} />
        </div>

        <Link href={`/college/${college.id}`} className="block">
          <h3 className="text-base font-bold text-slate-800 dark:text-slate-100 group-hover:text-[#4b41e1] line-clamp-1 transition-colors font-display mb-2">
            {college.name}
          </h3>
        </Link>

        {/* Divider */}
        <div className="h-px bg-slate-100 dark:bg-slate-800/80 my-3" />

        {/* Placement Packages & Fees Row */}
        <div className="grid grid-cols-2 gap-4 mt-auto">
          {/* Average package */}
          <div className="flex flex-col">
            <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Avg Package</span>
            <span className="flex items-baseline text-slate-800 dark:text-slate-200 font-extrabold text-sm mt-0.5">
              {college.averagePackage} <span className="text-[10px] font-medium text-slate-500 ml-0.5">LPA</span>
            </span>
          </div>

          {/* Average Fees */}
          <div className="flex flex-col">
            <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Annual Fees</span>
            <span className="flex items-baseline text-slate-800 dark:text-slate-200 font-extrabold text-sm mt-0.5">
              <span className="text-[10px] font-semibold mr-0.5">₹</span>
              {college.fees >= 100000 
                ? `${(college.fees / 100000).toFixed(2)}L` 
                : college.fees.toLocaleString('en-IN')
              }
            </span>
          </div>
        </div>

        {/* View Details Link */}
        <Link
          href={`/college/${college.id}`}
          className="mt-4 flex items-center justify-center w-full py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-[#4b41e1] text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-white hover:bg-[#4b41e1] dark:hover:bg-[#4b41e1] transition-all duration-200"
        >
          View College Details
        </Link>
      </div>
    </div>
  );
}
