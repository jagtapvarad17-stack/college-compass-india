import { useQuery } from '@tanstack/react-query';

export interface CollegeSearchParams {
  q?: string;
  state?: string;
  city?: string;
  course?: string;
  minFees?: number;
  maxFees?: number;
  minRating?: number;
  maxRanking?: number;
  naacGrade?: string;
  sortBy?: string;
  page?: number;
  limit?: number;
}

export function useColleges(params: CollegeSearchParams = {}) {
  return useQuery({
    queryKey: ['colleges', params],
    queryFn: async () => {
      const searchParams = new URLSearchParams();
      Object.entries(params).forEach(([key, val]) => {
        if (val !== undefined && val !== null && val !== '') {
          searchParams.append(key, String(val));
        }
      });

      const res = await fetch(`/api/colleges?${searchParams.toString()}`);
      if (!res.ok) throw new Error('Failed to fetch colleges');
      return res.json();
    },
  });
}

export function useCollege(id: string) {
  return useQuery({
    queryKey: ['college', id],
    queryFn: async () => {
      if (!id) return null;
      const res = await fetch(`/api/colleges/${id}`);
      if (!res.ok) throw new Error('Failed to fetch college details');
      return res.json();
    },
    enabled: !!id,
  });
}

export function useCollegeSuggestions(query: string) {
  return useQuery({
    queryKey: ['college-suggestions', query],
    queryFn: async () => {
      if (!query || query.length < 2) return { suggestions: [] };
      const res = await fetch(`/api/colleges/suggestions?q=${encodeURIComponent(query)}`);
      if (!res.ok) throw new Error('Failed to fetch suggestions');
      return res.json();
    },
    enabled: query.length >= 2,
    staleTime: 60 * 1000, // 1 minute cache
  });
}

export function useRecommendedColleges() {
  return useQuery({
    queryKey: ['recommended-colleges'],
    queryFn: async () => {
      const res = await fetch('/api/colleges/recommended');
      if (!res.ok) throw new Error('Failed to fetch recommended colleges');
      return res.json();
    },
  });
}
