'use client';

import React from 'react';
import { LucideIcon, FileQuestion } from 'lucide-react';
import Link from 'next/link';

interface EmptyStateProps {
  title: string;
  description: string;
  icon?: LucideIcon;
  actionLabel?: string;
  actionHref?: string;
  onClickAction?: () => void;
}

export default function EmptyState({
  title,
  description,
  icon: Icon = FileQuestion,
  actionLabel,
  actionHref,
  onClickAction,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center text-center p-8 border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm max-w-md mx-auto my-6">
      <div className="p-3 bg-slate-100 dark:bg-slate-800 rounded-full mb-4 text-[#4b41e1]">
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200 mb-1">{title}</h3>
      <p className="text-sm text-slate-500 dark:text-slate-400 mb-5 leading-relaxed">{description}</p>
      
      {actionLabel && actionHref && (
        <Link
          href={actionHref}
          className="px-4.5 py-2.5 rounded-xl text-sm font-semibold text-white bg-[#4b41e1] hover:bg-[#382fcc] shadow-md shadow-[#4b41e1]/20 hover:shadow-lg transition-all duration-200"
        >
          {actionLabel}
        </Link>
      )}

      {actionLabel && onClickAction && (
        <button
          onClick={onClickAction}
          className="px-4.5 py-2.5 rounded-xl text-sm font-semibold text-white bg-[#4b41e1] hover:bg-[#382fcc] shadow-md shadow-[#4b41e1]/20 hover:shadow-lg transition-all duration-200"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
