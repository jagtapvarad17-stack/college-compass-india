import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

export function useSavedColleges() {
  return useQuery({
    queryKey: ['saved-colleges'],
    queryFn: async () => {
      const res = await fetch('/api/saved');
      if (!res.ok) {
        if (res.status === 401) return { savedColleges: [] };
        throw new Error('Failed to fetch saved colleges');
      }
      return res.json();
    },
  });
}

export function useToggleSave() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (collegeId: string) => {
      const res = await fetch('/api/saved', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ collegeId }),
      });
      if (!res.ok) throw new Error('Failed to toggle save state');
      return res.json();
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['saved-colleges'] });
      queryClient.invalidateQueries({ queryKey: ['college'] });
    },
  });
}
