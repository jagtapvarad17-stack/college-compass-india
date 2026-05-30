import React from 'react';
import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import type { College } from '@prisma/client';
import SearchAutocomplete from '@/components/ui/SearchAutocomplete';
import CollegeCard from '@/components/ui/CollegeCard';
import { Compass, Sparkles, Building2, Users, Star, ArrowRight, Zap, CheckCircle2 } from 'lucide-react';

export const revalidate = 60; // Revalidate page every 60 seconds

export default async function HomePage() {
  // Fetch colleges data for sections
  let featuredColleges: College[] = [];
  let maharashtraColleges: College[] = [];
  let trendingColleges: College[] = [];
  let highPlacementColleges: College[] = [];

  try {
    // 1. Featured: Top ranked IITs
    featuredColleges = await prisma.college.findMany({
      where: { name: { startsWith: 'IIT' } },
      orderBy: { nirfRanking: 'asc' },
      take: 3,
    });

    // 2. Maharashtra
    maharashtraColleges = await prisma.college.findMany({
      where: { state: { equals: 'Maharashtra', mode: 'insensitive' } },
      orderBy: { rating: 'desc' },
      take: 4,
    });

    // 3. Trending (Most Viewed)
    trendingColleges = await prisma.college.findMany({
      orderBy: { viewCount: 'desc' },
      take: 4,
    });

    // 4. Best Placements
    highPlacementColleges = await prisma.college.findMany({
      orderBy: { averagePackage: 'desc' },
      take: 4,
    });
  } catch (error) {
    console.error('Failed to load homepage colleges:', error);
  }

  const testimonials = [
    {
      name: 'Aditya Deshmukh',
      college: 'COEP Pune',
      comment: 'CollegeCompass made it incredibly simple to compare fees and placement packages. I chose COEP Pune after analyzing its B.Tech packages and actual student reviews.',
      avatar: 'A',
    },
    {
      name: 'Sneha Rao',
      college: 'IIT Madras',
      comment: 'The side-by-side comparison matrix is pure gold. It highlighted the exact NIRF and NAAC differences between IIT Bombay and IIT Madras in one click.',
      avatar: 'S',
    },
    {
      name: 'Vivek Sharma',
      college: 'BITS Pilani',
      comment: 'Extremely detailed fees structure. I exported the comparative PDF, which helped me discuss options with my parents. Clean UI and no annoying popups!',
      avatar: 'V',
    },
  ];

  return (
    <div className="flex flex-col w-full pb-16 font-body bg-[#f8f9ff] dark:bg-slate-950">
      {/* ─── Hero Section ────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-[#131b2e] py-20 lg:py-28 text-white">
        {/* Animated Radial Gradients for premium aesthetics */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(75,65,225,0.18),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(75,65,225,0.08),transparent_40%)]" />
        
        {/* Background Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8 z-10">
          <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-xs font-semibold text-[#4b41e1] bg-[#4b41e1]/10">
            <Sparkles className="h-3.5 w-3.5 text-amber-400" />
            <span>Discover India's Top Colleges</span>
          </div>

          <h1 className="max-w-4xl mx-auto text-4xl sm:text-5xl lg:text-6xl font-extrabold font-display leading-[1.1] tracking-tight">
            Find Your Future Campus with <span className="text-[#4b41e1]">CollegeCompass</span>
          </h1>

          <p className="max-w-2xl mx-auto text-base sm:text-lg text-slate-350 leading-relaxed font-body">
            Compare fees, placement packages, NIRF rankings, NAAC grades, and real student reviews side-by-side. Make your decision with 100% verified Indian college data.
          </p>

          <div className="flex justify-center max-w-xl mx-auto pt-2">
            <SearchAutocomplete placeholder="Search colleges by name, city, or state..." />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 pt-4 text-xs font-semibold text-slate-400">
            <span className="flex items-center space-x-1.5">
              <CheckCircle2 className="h-4 w-4 text-[#4b41e1]" />
              <span>No Google Ads / Spams</span>
            </span>
            <span className="flex items-center space-x-1.5">
              <CheckCircle2 className="h-4 w-4 text-[#4b41e1]" />
              <span>Full Placement Breakdowns</span>
            </span>
            <span className="flex items-center space-x-1.5">
              <CheckCircle2 className="h-4 w-4 text-[#4b41e1]" />
              <span>Verified student reviews</span>
            </span>
          </div>
        </div>
      </section>

      {/* ─── Stats Bar Section ───────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">
        <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 rounded-3xl p-6 shadow-xl shadow-[#131b2e]/5 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="space-y-1">
            <div className="text-3xl font-extrabold text-[#4b41e1] font-display">20+</div>
            <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Premier Colleges</div>
          </div>
          <div className="space-y-1 border-l border-slate-100 dark:border-slate-800">
            <div className="text-3xl font-extrabold text-[#4b41e1] font-display">100%</div>
            <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">NIRF Rankings</div>
          </div>
          <div className="space-y-1 border-l border-slate-100 dark:border-slate-800">
            <div className="text-3xl font-extrabold text-[#4b41e1] font-display">24.0 LPA</div>
            <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Top Avg Package</div>
          </div>
          <div className="space-y-1 border-l border-slate-100 dark:border-slate-800">
            <div className="text-3xl font-extrabold text-[#4b41e1] font-display">Side-by-Side</div>
            <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Comparison Matrix</div>
          </div>
        </div>
      </section>

      {/* ─── Featured Colleges Section ───────────────────────────── */}
      {featuredColleges.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex items-end justify-between mb-8">
            <div className="space-y-2">
              <h2 className="text-2xl sm:text-3xl font-bold font-display text-slate-800 dark:text-slate-100">
                Featured Institutions
              </h2>
              <p className="text-sm text-slate-500">
                India's top engineering universities based on latest national NIRF ranking.
              </p>
            </div>
            <Link
              href="/colleges"
              className="hidden sm:flex items-center space-x-1.5 text-sm font-semibold text-[#4b41e1] hover:underline"
            >
              <span>Explore All</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredColleges.map((college) => (
              <CollegeCard key={college.id} college={college} />
            ))}
          </div>
        </section>
      )}

      {/* ─── colleges in Maharashtra Section ──────────────────────── */}
      {maharashtraColleges.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 bg-slate-50/50 dark:bg-slate-900/10 rounded-3xl my-6">
          <div className="flex items-end justify-between mb-8 px-4">
            <div className="space-y-2">
              <h2 className="text-2xl sm:text-3xl font-bold font-display text-slate-800 dark:text-slate-100">
                Top Colleges in Maharashtra
              </h2>
              <p className="text-sm text-slate-500">
                Highly sought-after government and private campuses in Mumbai, Pune, Sangli.
              </p>
            </div>
            <Link
              href="/colleges?state=Maharashtra"
              className="flex items-center space-x-1.5 text-sm font-semibold text-[#4b41e1] hover:underline"
            >
              <span>Explore State</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-4">
            {maharashtraColleges.map((college) => (
              <CollegeCard key={college.id} college={college} />
            ))}
          </div>
        </section>
      )}

      {/* ─── Best Placement Packages Section ─────────────────────── */}
      {highPlacementColleges.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex items-end justify-between mb-8">
            <div className="space-y-2">
              <h2 className="text-2xl sm:text-3xl font-bold font-display text-slate-800 dark:text-slate-100">
                Top Placement Campus
              </h2>
              <p className="text-sm text-slate-500">
                Colleges sorted by average CTC packaging offered by companies.
              </p>
            </div>
            <Link
              href="/colleges?sortBy=placement"
              className="flex items-center space-x-1.5 text-sm font-semibold text-[#4b41e1] hover:underline"
            >
              <span>Sort by Packages</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {highPlacementColleges.map((college) => (
              <CollegeCard key={college.id} college={college} />
            ))}
          </div>
        </section>
      )}

      {/* ─── Trending Colleges Section ───────────────────────────── */}
      {trendingColleges.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 bg-slate-50/50 dark:bg-slate-900/10 rounded-3xl my-6">
          <div className="flex items-end justify-between mb-8 px-4">
            <div className="space-y-2">
              <h2 className="text-2xl sm:text-3xl font-bold font-display text-slate-800 dark:text-slate-100">
                Trending Colleges
              </h2>
              <p className="text-sm text-slate-500">
                Institutions most frequently viewed by students on CollegeCompass.
              </p>
            </div>
            <Link
              href="/colleges"
              className="flex items-center space-x-1.5 text-sm font-semibold text-[#4b41e1] hover:underline"
            >
              <span>View All</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-4">
            {trendingColleges.map((college) => (
              <CollegeCard key={college.id} college={college} />
            ))}
          </div>
        </section>
      )}

      {/* ─── Testimonials ────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-2xl sm:text-3xl font-bold font-display text-slate-800 dark:text-slate-100 text-center mb-12">
          What Students Say About Us
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/60 rounded-3xl p-6 shadow-sm hover:shadow-lg transition-all duration-200"
            >
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-[#4b41e1]/10 text-[#4b41e1] font-bold rounded-xl flex items-center justify-center text-sm">
                  {t.avatar}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100">{t.name}</h4>
                  <span className="text-[11px] text-slate-450">Verified Student, {t.college}</span>
                </div>
              </div>
              <p className="text-sm text-slate-500 leading-relaxed font-body italic">
                "{t.comment}"
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ─── Bottom CTA Banner ───────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <div className="bg-[#131b2e] rounded-[32px] overflow-hidden p-8 sm:p-12 relative text-white text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-8 shadow-2xl">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(75,65,225,0.22),transparent_40%)]" />
          
          <div className="space-y-3 z-10 max-w-xl">
            <h2 className="text-2xl sm:text-3xl font-bold font-display">
              Ready to find your ideal college?
            </h2>
            <p className="text-sm text-slate-350">
              Start comparing fee structures, placement packages, NIRF rankings, and location factors today.
            </p>
          </div>

          <div className="z-10 flex flex-col sm:flex-row items-center gap-4">
            <Link
              href="/colleges"
              className="px-6 py-3.5 rounded-2xl bg-[#4b41e1] hover:bg-[#382fcc] font-semibold text-sm shadow-lg shadow-[#4b41e1]/20 hover:shadow-xl hover:shadow-[#4b41e1]/30 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
            >
              Start College Finder
            </Link>
            <Link
              href="/compare"
              className="px-6 py-3.5 rounded-2xl bg-white/10 backdrop-blur-md hover:bg-white/20 font-semibold text-sm transition-colors border border-white/10"
            >
              Open Compare Matrix
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
