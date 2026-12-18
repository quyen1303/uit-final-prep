'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { SUBJECTS } from '@/data';
import { CPP_FOR_OOP_TOPICS } from '@/data/cppForOop';

interface AppContextValue {
  dark: boolean;
  toggleDark: () => void;
  completedIds: string[];
  toggleCompleted: (id: string) => void;
  isCompleted: (id: string) => boolean;
  totalTrackedItems: number;
  completionPercent: number;
}

const AppContext = createContext<AppContextValue | null>(null);

const PROGRESS_KEY = 'uit-final-prep-v2-progress';
const THEME_KEY = 'uit-final-prep-theme-v1';

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [dark, setDark] = useState(false);
  const [completedIds, setCompletedIds] = useState<string[]>([]);
  const [mounted, setMounted] = useState(false);

  const totalTrackedItems =
    CPP_FOR_OOP_TOPICS.length +
    SUBJECTS.reduce(
      (acc, s) =>
        acc +
        s.exams.reduce((eAcc, e) => eAcc + e.questions.length, 0) +
        s.quizzes.length,
      0
    );

  useEffect(() => {
    setMounted(true);
    try {
      const savedTheme = localStorage.getItem(THEME_KEY);
      if (savedTheme === 'dark') {
        setDark(true);
        document.documentElement.classList.add('dark');
      }
      const savedProgress = localStorage.getItem(PROGRESS_KEY);
      if (savedProgress) {
        const parsed = JSON.parse(savedProgress);
        if (Array.isArray(parsed)) setCompletedIds(parsed);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const toggleDark = () => {
    setDark((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle('dark', next);
      try {
        localStorage.setItem(THEME_KEY, next ? 'dark' : 'light');
      } catch {
        // ignore
      }
      return next;
    });
  };

  const toggleCompleted = (id: string) => {
    setCompletedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      try {
        localStorage.setItem(PROGRESS_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const isCompleted = (id: string) => completedIds.includes(id);

  const completionPercent =
    mounted && totalTrackedItems > 0
      ? Math.round((completedIds.length / totalTrackedItems) * 100)
      : 0;

  return (
    <AppContext.Provider
      value={{
        dark,
        toggleDark,
        completedIds,
        toggleCompleted,
        isCompleted,
        totalTrackedItems,
        completionPercent,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppState() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useAppState must be used inside AppProvider');
  return ctx;
}
