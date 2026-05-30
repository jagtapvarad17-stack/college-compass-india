'use client';

import React from 'react';
import { User, Calendar, Trash2 } from 'lucide-react';
import StarRating from './StarRating';

interface ReviewCardProps {
  review: {
    id: string;
    rating: number;
    comment: string;
    createdAt: string;
    user: {
      id: string;
      name: string;
    };
  };
  currentUser: { id: string; role: 'STUDENT' | 'ADMIN' } | null;
  onDelete?: (reviewId: string) => void;
}

export default function ReviewCard({ review, currentUser, onDelete }: ReviewCardProps) {
  const isAuthor = currentUser?.id === review.user.id;
  const isAdmin = currentUser?.role === 'ADMIN';
  const canDelete = isAuthor || isAdmin;

  const formattedDate = new Date(review.createdAt).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  return (
    <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-2xl p-5 relative transition-all hover:border-[#4b41e1]/20">
      {/* Header */}
      <div className="flex items-start justify-between mb-3.5">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-[#4b41e1]/10 text-[#4b41e1] flex items-center justify-center font-bold text-sm">
            {review.user.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100">{review.user.name}</h4>
            <div className="flex items-center text-[10px] text-slate-400 font-semibold mt-0.5 space-x-2">
              <span className="flex items-center space-x-1">
                <Calendar className="h-3 w-3" />
                <span>{formattedDate}</span>
              </span>
            </div>
          </div>
        </div>

        <StarRating rating={review.rating} size={14} />
      </div>

      {/* Comment */}
      <p className="text-sm text-slate-600 dark:text-slate-350 leading-relaxed font-body">
        {review.comment}
      </p>

      {/* Actions */}
      {canDelete && onDelete && (
        <button
          onClick={() => onDelete(review.id)}
          className="absolute bottom-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 transition-all duration-150"
          title="Delete Review"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
