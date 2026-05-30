import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

export function useComparisons() {
  return useQuery({
    queryKey: ['comparisons'],
    queryFn: async () => {
      const res = await fetch('/api/comparisons');
      if (!res.ok) {
        if (res.status === 401) return { comparisons: [] };
        throw new Error('Failed to fetch comparisons');
      }
      return res.json();
    },
  });
}

export function useSaveComparison() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ comparisonName, collegeIds }: { comparisonName: string; collegeIds: string[] }) => {
      const res = await fetch('/api/comparisons', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ comparisonName, collegeIds }),
      });
      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.message || 'Failed to save comparison');
      }
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['comparisons'] });
    },
  });
}

export function useDeleteComparison() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`/api/comparisons/${id}`, {
        method: 'DELETE',
      });
      if (!res.ok) throw new Error('Failed to delete comparison');
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['comparisons'] });
    },
  });
}

export function useRenameComparison() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, comparisonName }: { id: string; comparisonName: string }) => {
      const res = await fetch(`/api/comparisons/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ comparisonName }),
      });
      if (!res.ok) throw new Error('Failed to rename comparison');
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['comparisons'] });
    },
  });
}

export function useSharedComparison(token: string) {
  return useQuery({
    queryKey: ['shared-comparison', token],
    queryFn: async () => {
      if (!token) return null;
      const res = await fetch(`/api/comparisons/shared/${token}`);
      if (!res.ok) throw new Error('Failed to fetch shared comparison');
      return res.json();
    },
    enabled: !!token,
  });
}
