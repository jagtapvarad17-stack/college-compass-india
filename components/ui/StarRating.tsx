'use client';

import React, { useState } from 'react';
import { Star } from 'lucide-react';

interface StarRatingProps {
  rating: number;
  interactive?: boolean;
  onChange?: (rating: number) => void;
  size?: number;
  className?: string;
}

export default function StarRating({
  rating,
  interactive = false,
  onChange,
  size = 18,
  className = '',
}: StarRatingProps) {
  const [hoverRating, setHoverRating] = useState<number | null>(null);

  const handleClick = (value: number) => {
    if (interactive && onChange) {
      onChange(value);
    }
  };

  const handleMouseEnter = (value: number) => {
    if (interactive) {
      setHoverRating(value);
    }
  };

  const handleMouseLeave = () => {
    if (interactive) {
      setHoverRating(null);
    }
  };

  const currentRating = hoverRating !== null ? hoverRating : rating;

  return (
    <div className={`flex items-center space-x-0.5 ${className}`} onMouseLeave={handleMouseLeave}>
      {[1, 2, 3, 4, 5].map((star) => {
        // Calculate fill state
        let fillType: 'full' | 'half' | 'empty' = 'empty';
        if (currentRating >= star) {
          fillType = 'full';
        } else if (currentRating > star - 1 && currentRating < star) {
          fillType = 'half';
        }

        return (
          <button
            key={star}
            type="button"
            disabled={!interactive}
            onClick={() => handleClick(star)}
            onMouseEnter={() => handleMouseEnter(star)}
            className={`transition-transform duration-100 ${
              interactive ? 'cursor-pointer hover:scale-125 focus:outline-none' : 'cursor-default'
            }`}
            style={{ width: size, height: size }}
          >
            <div className="relative" style={{ width: size, height: size }}>
              {/* Empty Star Background */}
              <Star
                size={size}
                className="text-amber-300 fill-transparent absolute top-0 left-0"
              />
              
              {/* Full Star Overlay */}
              {fillType === 'full' && (
                <Star
                  size={size}
                  className="text-amber-400 fill-amber-400 absolute top-0 left-0 animate-in zoom-in-50 duration-250"
                />
              )}

              {/* Half Star Overlay */}
              {fillType === 'half' && (
                <div className="absolute top-0 left-0 overflow-hidden" style={{ width: '50%' }}>
                  <Star
                    size={size}
                    className="text-amber-400 fill-amber-400"
                  />
                </div>
              )}
            </div>
          </button>
        );
      })}
      
      {!interactive && rating > 0 && (
        <span className="text-xs font-semibold text-slate-500 ml-1.5 pt-0.5">
          {rating.toFixed(1)}
        </span>
      )}
    </div>
  );
}
