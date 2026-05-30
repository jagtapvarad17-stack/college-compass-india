'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export interface CompareCollege {
  id: string;
  name: string;
  image: string;
  city: string;
  state: string;
  fees: number;
  rating: number;
}

interface CompareContextType {
  compareList: CompareCollege[];
  addToCompare: (college: CompareCollege) => boolean; // Returns true if added, false otherwise
  removeFromCompare: (collegeId: string) => void;
  clearCompare: () => void;
  isInCompare: (collegeId: string) => boolean;
}

const CompareContext = createContext<CompareContextType | undefined>(undefined);

export function CompareProvider({ children }: { children: React.ReactNode }) {
  const [compareList, setCompareList] = useState<CompareCollege[]>([]);

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('college_compare_list');
    if (saved) {
      try {
        setCompareList(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse compare list from localStorage', e);
      }
    }
  }, []);

  // Save to localStorage when compareList changes
  const saveToLocalStorage = (list: CompareCollege[]) => {
    setCompareList(list);
    localStorage.setItem('college_compare_list', JSON.stringify(list));
  };

  const addToCompare = (college: CompareCollege): boolean => {
    // Max 3 colleges
    if (compareList.length >= 3) {
      return false;
    }
    
    // Avoid duplicates
    if (compareList.some((item) => item.id === college.id)) {
      return true;
    }

    const newList = [...compareList, college];
    saveToLocalStorage(newList);
    return true;
  };

  const removeFromCompare = (collegeId: string) => {
    const newList = compareList.filter((item) => item.id !== collegeId);
    saveToLocalStorage(newList);
  };

  const clearCompare = () => {
    saveToLocalStorage([]);
  };

  const isInCompare = (collegeId: string): boolean => {
    return compareList.some((item) => item.id === collegeId);
  };

  return (
    <CompareContext.Provider
      value={{
        compareList,
        addToCompare,
        removeFromCompare,
        clearCompare,
        isInCompare,
      }}
    >
      {children}
    </CompareContext.Provider>
  );
}

export function useCompareContext() {
  const context = useContext(CompareContext);
  if (context === undefined) {
    throw new Error('useCompareContext must be used within a CompareProvider');
  }
  return context;
}
