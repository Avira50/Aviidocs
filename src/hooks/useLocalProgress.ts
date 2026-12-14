import { useEffect, useState } from 'react';
import { Language, UserProgress } from '../types/kali';

const PROGRESS_KEY = 'kalidocs_user_progress_v1';
const LANG_KEY = 'kalidocs_language_v1';
const WELCOME_HIDDEN_KEY = 'aviidocs_welcome_hidden_v1';

const DEFAULT_PROGRESS: UserProgress = {
  practicedToolIds: [],
  bookmarkedToolIds: [],
  completedRoadmapDays: [],
};

export function useLocalProgress() {
  const [progress, setProgress] = useState<UserProgress>(() => {
    try {
      const raw = localStorage.getItem(PROGRESS_KEY);
      if (!raw) return DEFAULT_PROGRESS;
      const parsed = JSON.parse(raw) as Partial<UserProgress>;
      return {
        practicedToolIds: Array.isArray(parsed.practicedToolIds)
          ? parsed.practicedToolIds
          : [],
        bookmarkedToolIds: Array.isArray(parsed.bookmarkedToolIds)
          ? parsed.bookmarkedToolIds
          : [],
        completedRoadmapDays: Array.isArray(parsed.completedRoadmapDays)
          ? parsed.completedRoadmapDays
          : [],
      };
    } catch {
      return DEFAULT_PROGRESS;
    }
  });

  const [language, setLanguage] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(LANG_KEY);
      return saved === 'hinglish' ? 'hinglish' : 'en';
    } catch {
      return 'en';
    }
  });

  const [welcomeHidden, setWelcomeHidden] = useState<boolean>(() => {
    try {
      return localStorage.getItem(WELCOME_HIDDEN_KEY) === 'true';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors in restricted iframe sandboxes
    }
  }, [progress]);

  useEffect(() => {
    try {
      localStorage.setItem(LANG_KEY, language);
    } catch {
      // Ignore storage errors
    }
  }, [language]);

  useEffect(() => {
    try {
      localStorage.setItem(WELCOME_HIDDEN_KEY, welcomeHidden ? 'true' : 'false');
    } catch {
      // Ignore storage errors
    }
  }, [welcomeHidden]);

  const togglePracticed = (toolId: string) => {
    setProgress((prev) => {
      const exists = prev.practicedToolIds.includes(toolId);
      return {
        ...prev,
        practicedToolIds: exists
          ? prev.practicedToolIds.filter((id) => id !== toolId)
          : [...prev.practicedToolIds, toolId],
      };
    });
  };

  const markPracticed = (toolId: string) => {
    setProgress((prev) => {
      if (prev.practicedToolIds.includes(toolId)) return prev;
      return {
        ...prev,
        practicedToolIds: [...prev.practicedToolIds, toolId],
      };
    });
  };

  const toggleBookmarked = (toolId: string) => {
    setProgress((prev) => {
      const exists = prev.bookmarkedToolIds.includes(toolId);
      return {
        ...prev,
        bookmarkedToolIds: exists
          ? prev.bookmarkedToolIds.filter((id) => id !== toolId)
          : [...prev.bookmarkedToolIds, toolId],
      };
    });
  };

  const toggleRoadmapDay = (day: number) => {
    setProgress((prev) => {
      const exists = prev.completedRoadmapDays.includes(day);
      return {
        ...prev,
        completedRoadmapDays: exists
          ? prev.completedRoadmapDays.filter((d) => d !== day)
          : [...prev.completedRoadmapDays, day].sort((a, b) => a - b),
      };
    });
  };

  const resetProgress = () => {
    setProgress(DEFAULT_PROGRESS);
  };

  const hideWelcome = () => setWelcomeHidden(true);
  const showWelcome = () => setWelcomeHidden(false);

  return {
    progress,
    language,
    setLanguage,
    welcomeHidden,
    hideWelcome,
    showWelcome,
    togglePracticed,
    markPracticed,
    toggleBookmarked,
    toggleRoadmapDay,
    resetProgress,
  };
}
