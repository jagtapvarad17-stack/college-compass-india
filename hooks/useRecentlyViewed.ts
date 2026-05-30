import { useQuery } from '@tanstack/react-query';

export function useRecentlyViewed() {
  return useQuery({
    queryKey: ['recently-viewed'],
    queryFn: async () => {
      const res = await fetch('/api/recently-viewed');
      if (!res.ok) {
        if (res.status === 401) return { recentlyViewed: [] };
        throw new Error('Failed to fetch recently viewed colleges');
      }
      return res.json();
    },
  });
}
