'use client';

import React from 'react';
import StarRating from './StarRating';
import { Sparkles, Award, MapPin, ExternalLink, ShieldCheck } from 'lucide-react';
import Link from 'next/link';

interface ComparisonTableProps {
  colleges: any[]; // Array of college details
}

export default function ComparisonTable({ colleges }: ComparisonTableProps) {
  if (!colleges || colleges.length === 0) return null;

  // Helper functions to find the best value across compared colleges
  const getBestValue = (key: string, type: 'min' | 'max') => {
    if (colleges.length < 2) return null;

    const values = colleges.map((c) => {
      const val = c[key];
      return typeof val === 'number' ? val : parseFloat(val) || 0;
    });

    const bestVal = type === 'min' ? Math.min(...values) : Math.max(...values);
    
    // Check if all values are equal
    if (values.every(v => v === values[0])) return null;

    return bestVal;
  };

  const bestFees = getBestValue('fees', 'min');
  const bestAvgPackage = getBestValue('averagePackage', 'max');
  const bestHighestPackage = getBestValue('highestPackage', 'max');
  const bestPlacement = getBestValue('placementPercentage', 'max');
  const bestRating = getBestValue('rating', 'max');
  const bestRanking = getBestValue('nirfRanking', 'min'); // Lower number rank is better!

  const renderValueCell = (college: any, key: string, bestValue: number | null, displayValue: string, isBetterGreen = true) => {
    const rawVal = college[key];
    const isBest = bestValue !== null && rawVal === bestValue;

    return (
      <div className={`p-4 flex flex-col justify-center h-full transition-all duration-200 ${
        isBest && isBetterGreen
          ? 'bg-emerald-50/50 dark:bg-emerald-950/20 border-x-2 border-emerald-500/30'
          : ''
      }`}>
        <span className={`text-sm font-bold ${
          isBest && isBetterGreen
            ? 'text-emerald-600 dark:text-emerald-400 font-extrabold'
            : 'text-slate-800 dark:text-slate-200'
        }`}>
          {displayValue}
        </span>
        {isBest && isBetterGreen && (
          <span className="text-[9px] font-bold text-emerald-600 dark:text-emerald-500 uppercase tracking-wider mt-0.5 flex items-center space-x-0.5">
            <Sparkles className="h-2.5 w-2.5" />
            <span>Best Value</span>
          </span>
        )}
      </div>
    );
  };

  return (
    <div className="w-full overflow-x-auto border border-slate-200 dark:border-slate-800 rounded-2xl bg-white dark:bg-slate-900 shadow-xl shadow-[#131b2e]/5">
      <table className="w-full border-collapse table-fixed min-w-[700px]">
        <thead>
          <tr className="border-b border-slate-200 dark:border-slate-850 bg-slate-50/50 dark:bg-slate-900/50">
            {/* First column: empty header */}
            <th className="w-1/4 p-4 text-left font-display text-xs font-bold text-slate-400 uppercase tracking-wider">
              Comparison Grid
            </th>
            {colleges.map((college) => (
              <th key={college.id} className="p-4 text-left border-l border-slate-200/60 dark:border-slate-800/60 relative">
                <div className="flex flex-col space-y-2">
                  <div className="relative h-24 w-full rounded-xl overflow-hidden bg-slate-100 mb-2">
                    <img
                      src={college.image}
                      alt={college.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <Link href={`/college/${college.id}`} className="hover:underline flex items-start justify-between group">
                    <span className="text-sm font-bold text-slate-800 dark:text-slate-100 group-hover:text-[#4b41e1] line-clamp-2">
                      {college.name}
                    </span>
                    <ExternalLink className="h-3.5 w-3.5 text-slate-400 ml-1.5 flex-shrink-0 group-hover:text-[#4b41e1]" />
                  </Link>
                  <span className="text-[10px] text-slate-400 font-semibold flex items-center">
                    <MapPin className="h-3 w-3 mr-0.5 text-slate-400" />
                    {college.city}, {college.state}
                  </span>
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 dark:divide-slate-850">
          {/* NIRF Rank Row */}
          <tr>
            <td className="p-4 text-xs font-bold text-slate-400 uppercase tracking-wider bg-slate-50/30 dark:bg-slate-950/10">
              NIRF Rank
            </td>
            {colleges.map((c) => {
              const isBest = bestRanking !== null && c.nirfRanking === bestRanking;
              return (
                <td key={c.id} className="border-l border-slate-100 dark:border-slate-850 h-full p-0">
                  <div className={`p-4 flex flex-col justify-center h-full ${
                    isBest ? 'bg-emerald-50/50 dark:bg-emerald-950/20 border-x-2 border-emerald-500/30' : ''
                  }`}>
                    {c.nirfRanking ? (
                      <span className={`text-sm font-bold ${isBest ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-800 dark:text-slate-200'}`}>
                        #{c.nirfRanking}
                      </span>
                    ) : (
                      <span className="text-sm text-slate-400">N/A</span>
                    )}
                  </div>
                </td>
              );
            })}
          </tr>

          {/* NAAC Grade Row */}
          <tr>
            <td className="p-4 text-xs font-bold text-slate-400 uppercase tracking-wider bg-slate-50/30 dark:bg-slate-950/10">
              NAAC Grade
            </td>
            {colleges.map((c) => (
              <td key={c.id} className="border-l border-slate-100 dark:border-slate-850 p-4 text-sm font-bold text-slate-800 dark:text-slate-200">
                {c.naacGrade ? (
                  <span className="inline-flex items-center px-2 py-0.5 rounded bg-blue-50 text-blue-700 dark:bg-blue-950/30 dark:text-blue-400">
                    {c.naacGrade}
                  </span>
                ) : (
                  <span className="text-slate-450">N/A</span>
                )}
              </td>
            ))}
          </tr>

          {/* Fees Row */}
          <tr>
            <td className="p-4 text-xs font-bold text-slate-400 uppercase tracking-wider bg-slate-50/30 dark:bg-slate-950/10">
              Annual Fees
            </td>
            {colleges.map((c) =>
              renderValueCell(
                c,
                'fees',
                bestFees,
                `₹ ${c.fees.toLocaleString('en-IN')}`
              )
            )}
          </tr>

          {/* Average Package Row */}
          <tr>
            <td className="p-4 text-xs font-bold text-slate-400 uppercase tracking-wider bg-slate-50/30 dark:bg-slate-950/10">
              Average Package
            </td>
            {colleges.map((c) =>
              renderValueCell(
                c,
                'averagePackage',
                bestAvgPackage,
                `${c.averagePackage} LPA`
              )
            )}
          </tr>

          {/* Highest Package Row */}
          <tr>
            <td className="p-4 text-xs font-bold text-slate-400 uppercase tracking-wider bg-slate-50/30 dark:bg-slate-950/10">
              Highest Package
            </td>
            {colleges.map((c) =>
              renderValueCell(
                c,
                'highestPackage',
                bestHighestPackage,
                `${c.highestPackage} LPA`
              )
            )}
          </tr>

          {/* Placement Percentage Row */}
          <tr>
            <td className="p-4 text-xs font-bold text-slate-400 uppercase tracking-wider bg-slate-50/30 dark:bg-slate-950/10">
              Placement Rate
            </td>
            {colleges.map((c) =>
              renderValueCell(
                c,
                'placementPercentage',
                bestPlacement,
                `${c.placementPercentage}%`
              )
            )}
          </tr>

          {/* Rating Row */}
          <tr>
            <td className="p-4 text-xs font-bold text-slate-400 uppercase tracking-wider bg-slate-50/30 dark:bg-slate-950/10">
              User Rating
            </td>
            {colleges.map((c) => {
              const isBest = bestRating !== null && c.rating === bestRating;
              return (
                <td key={c.id} className="border-l border-slate-100 dark:border-slate-850 h-full p-0">
                  <div className={`p-4 flex flex-col justify-center h-full ${
                    isBest ? 'bg-emerald-50/50 dark:bg-emerald-950/20 border-x-2 border-emerald-500/30' : ''
                  }`}>
                    <StarRating rating={c.rating} size={14} />
                  </div>
                </td>
              );
            })}
          </tr>

          {/* Facilities Row */}
          <tr>
            <td className="p-4 text-xs font-bold text-slate-400 uppercase tracking-wider bg-slate-50/30 dark:bg-slate-950/10">
              Key Facilities
            </td>
            {colleges.map((c) => (
              <td key={c.id} className="border-l border-slate-100 dark:border-slate-850 p-4">
                <div className="flex flex-wrap gap-1">
                  {c.facilities.slice(0, 5).map((fac: string) => (
                    <span key={fac} className="text-[10px] bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-350 px-1.5 py-0.5 rounded">
                      {fac}
                    </span>
                  ))}
                  {c.facilities.length > 5 && (
                    <span className="text-[10px] text-slate-400 px-1">+ {c.facilities.length - 5} more</span>
                  )}
                </div>
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );
}
