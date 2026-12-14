import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Award,
  BookMarked,
  Calendar,
  Menu,
  Search,
  Shield,
  X,
} from 'lucide-react';
import { GlobalSearchResult, searchAllTools } from '../data';
import { Language } from '../types/kali';

interface TopNavProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  practicedCount: number;
  totalTrackedCoreTools: number;
  bookmarkedCount: number;
  onOpenRoadmap: () => void;
  onOpenProgress: () => void;
  onToggleMobileSidebar: () => void;
  onSelectSearchResult: (result: GlobalSearchResult) => void;
  onGoHome: () => void;
}

export function TopNav({
  language,
  onLanguageChange,
  practicedCount,
  totalTrackedCoreTools,
  bookmarkedCount,
  onOpenRoadmap,
  onOpenProgress,
  onToggleMobileSidebar,
  onSelectSearchResult,
  onGoHome,
}: TopNavProps) {
  const [query, setQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [showBlueNotice, setShowBlueNotice] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const results = useMemo(() => searchAllTools(query, language), [query, language]);

  // Keyboard shortcut Cmd/Ctrl + K for instant search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        inputRef.current?.focus();
        setSearchFocused(true);
      } else if (e.key === 'Escape') {
        setSearchFocused(false);
        setShowBlueNotice(false);
        inputRef.current?.blur();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(e.target as Node)
      ) {
        setSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const progressPct =
    totalTrackedCoreTools > 0
      ? Math.min(100, Math.round((practicedCount / totalTrackedCoreTools) * 100))
      : 0;

  return (
    <header className="sticky top-0 z-40 border-b border-[#27272A] bg-[#09090B]/95 backdrop-blur-md">
      <div className="flex items-center justify-between gap-4 px-4 lg:px-6 h-16">
        {/* Left Zone: Mobile Toggle + Brand */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleMobileSidebar}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#27272A] bg-[#121216] text-zinc-300 hover:text-white hover:border-zinc-600 transition-colors cursor-pointer"
            aria-label="Open category navigation"
          >
            <Menu className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={onGoHome}
            className="flex items-center gap-2.5 text-left group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 rounded-md"
          >
            <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-red-600/15 border border-red-500/30 text-red-500 shrink-0">
              <Shield className="w-5 h-5" />
            </div>
            <span className="text-base font-bold tracking-tight text-zinc-100 whitespace-nowrap shrink-0">
              Aviidocs(Kali)
            </span>
          </button>
        </div>

        {/* Center Zone: Global Instant Search */}
        <div ref={searchContainerRef} className="relative flex-1 max-w-md">
          <div className="relative flex items-center">
            <Search className="w-4 h-4 text-zinc-500 absolute left-3 pointer-events-none" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onFocus={() => setSearchFocused(true)}
              onChange={(e) => {
                setQuery(e.target.value);
                setSearchFocused(true);
              }}
              placeholder={
                language === 'en'
                  ? 'Search tools, flags (-sV, -u), categories...'
                  : 'Tools, flags (-sV, -u), ya category search karo...'
              }
              aria-label="Search Aviidocs tools, flags, and categories"
              className="w-full h-10 pl-9 pr-14 rounded-lg bg-[#121216] border border-[#27272A] text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-red-500/70 transition-colors"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="absolute right-2.5 p-1 text-zinc-400 hover:text-zinc-100 cursor-pointer"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            ) : (
              <kbd className="hidden sm:inline-flex items-center px-1.5 py-0.5 text-[10px] font-mono text-zinc-500 bg-[#18181F] border border-[#27272A] rounded absolute right-2.5 pointer-events-none">
                Ctrl K
              </kbd>
            )}
          </div>

          {/* Search Results Dropdown */}
          {searchFocused && query.trim().length > 0 && (
            <div className="absolute left-0 right-0 top-12 z-50 rounded-xl border border-[#27272A] bg-[#121216] shadow-2xl overflow-hidden">
              <div className="px-3.5 py-2 border-b border-[#27272A] flex items-center justify-between text-xs text-zinc-400">
                <span>
                  {results.length}{' '}
                  {language === 'en' ? 'matching results' : 'results mile'}
                </span>
                <span className="font-mono text-[11px] text-zinc-500">ESC to close</span>
              </div>

              {results.length === 0 ? (
                <div className="px-4 py-6 text-center text-sm text-zinc-400">
                  {language === 'en'
                    ? `No tools or flags matched "${query}". Try "nmap", "-sV", "burpsuite", or "dns".`
                    : `Bhai, "${query}" se koi tool ya flag nahi mila. "nmap", "-sV", "burpsuite", ya "dns" try karo!`}
                </div>
              ) : (
                <ul className="max-h-96 overflow-y-auto divide-y divide-[#27272A]/70">
                  {results.map((item) => (
                    <li key={`${item.kind}-${item.id}`}>
                      <button
                        type="button"
                        onClick={() => {
                          onSelectSearchResult(item);
                          setSearchFocused(false);
                          setQuery('');
                        }}
                        className="w-full px-4 py-3 text-left hover:bg-[#1A1A22] transition-colors flex items-start justify-between gap-3 cursor-pointer"
                      >
                        <div className="min-w-0 space-y-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-mono text-sm font-semibold text-red-400">
                              {item.command}
                            </span>
                            <span className="text-xs text-zinc-500">·</span>
                            <span className="text-xs text-zinc-300 truncate">
                              {item.categoryName}
                            </span>
                            <span className="text-xs text-zinc-500">·</span>
                            <span className="text-xs text-zinc-400">
                              {item.matchedIn}
                            </span>
                          </div>
                          <p className="text-xs text-zinc-400 line-clamp-1">
                            {item.snippet}
                          </p>
                        </div>
                        <span className="text-[11px] font-medium text-zinc-400 shrink-0 whitespace-nowrap mt-0.5">
                          {item.kind === 'core'
                            ? 'Study Guide →'
                            : item.kind === 'directory'
                            ? 'Directory →'
                            : 'Preview →'}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>

        {/* Right Zone: Controls */}
        <div className="flex items-center gap-2.5 shrink-0">
          {/* Mode Segmented Control (Desktop XL) */}
          <div className="hidden xl:flex items-center p-1 rounded-lg bg-[#121216] border border-[#27272A]">
            <button
              type="button"
              onClick={() => setShowBlueNotice(false)}
              className="px-3 py-1.5 text-xs font-semibold rounded-md bg-red-600 text-white whitespace-nowrap shrink-0 cursor-pointer"
            >
              CLI &amp; Auditing Labs (Red)
            </button>
            <button
              type="button"
              onClick={() => setShowBlueNotice((prev) => !prev)}
              className="px-3 py-1.5 text-xs font-medium rounded-md text-zinc-400 hover:text-sky-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              SOC Log Analysis (Blue · Soon)
            </button>
          </div>

          {/* English | Hinglish Language Toggle */}
          <div
            className="flex items-center p-1 rounded-lg bg-[#121216] border border-[#27272A]"
            role="group"
            aria-label="Explanation Language"
          >
            <button
              type="button"
              onClick={() => onLanguageChange('en')}
              className={`px-2.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                language === 'en'
                  ? 'bg-zinc-100 text-zinc-950'
                  : 'text-zinc-400 hover:text-zinc-100'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => onLanguageChange('hinglish')}
              className={`px-2.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                language === 'hinglish'
                  ? 'bg-red-600 text-white'
                  : 'text-zinc-400 hover:text-zinc-100'
              }`}
            >
              Hinglish
            </button>
          </div>

          {/* Live Progress Tracker */}
          <button
            type="button"
            onClick={onOpenProgress}
            className="hidden md:flex items-center gap-2.5 px-3 py-1.5 rounded-lg bg-[#121216] border border-[#27272A] hover:border-zinc-600 transition-colors cursor-pointer shrink-0"
            title="View practiced & bookmarked tools"
          >
            <Award className="w-4 h-4 text-red-500 shrink-0" />
            <div className="flex flex-col items-start gap-1">
              <div className="flex items-center gap-2 text-[11px] leading-none tabular-nums">
                <span className="font-semibold text-zinc-100 whitespace-nowrap">
                  {practicedCount}/{totalTrackedCoreTools}
                </span>
                <span className="text-zinc-500">·</span>
                <span className="inline-flex items-center gap-1 text-zinc-400 whitespace-nowrap">
                  <BookMarked className="w-3 h-3" />
                  {bookmarkedCount}
                </span>
              </div>
              <div className="w-20 h-1.5 rounded-full bg-zinc-800 overflow-hidden">
                <div
                  className="h-full bg-red-500 transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
          </button>

          {/* 30-Day Study Roadmap Button */}
          <button
            type="button"
            onClick={onOpenRoadmap}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-white bg-red-600 hover:bg-red-500 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Calendar className="w-4 h-4 shrink-0" />
            <span className="hidden sm:inline">30-Day Roadmap</span>
          </button>
        </div>
      </div>

      {/* Expandable Blue-Team Coming Soon Notice (zero dead clicks) */}
      {showBlueNotice && (
        <div className="border-t border-[#27272A] bg-[#0D1320] px-4 lg:px-6 py-2.5 flex items-center justify-between gap-4 text-xs">
          <div className="text-sky-200">
            <span className="font-semibold text-sky-300">
              SOC Log Analysis (Blue Mode — Coming Soon):
            </span>{' '}
            {language === 'en'
              ? 'Upcoming defensive module pairing each CLI audit tool with corresponding Apache, Syslog, Suricata, and Windows Event ID detection queries.'
              : 'Bhai, jald aa raha hai Blue-Team module—har CLI tool ke corresponding Apache, Syslog, aur SIEM detection logs bhi yahin seekhoge.'}
          </div>
          <button
            type="button"
            onClick={() => setShowBlueNotice(false)}
            className="text-sky-300 hover:text-white font-medium whitespace-nowrap shrink-0 cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}
    </header>
  );
}
