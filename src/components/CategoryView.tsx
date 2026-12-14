import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  ExternalLink,
  Layers,
  Search,
  Youtube,
} from 'lucide-react';
import { buildYouTubeUrl } from '../data';
import {
  CategoryContent,
  CategoryMeta,
  CoreTool,
  Language,
} from '../types/kali';
import { CategoryIcon } from './CategoryIcon';

interface CategoryViewProps {
  category: CategoryMeta;
  content: CategoryContent;
  language: Language;
  practicedToolIds: string[];
  bookmarkedToolIds: string[];
  prevCategory: CategoryMeta | null;
  nextCategory: CategoryMeta | null;
  onSelectCoreTool: (tool: CoreTool) => void;
  onToggleBookmark: (toolId: string) => void;
  onJumpToPopulatedCategory: (categoryId: string) => void;
}

export function CategoryView({
  category,
  content,
  language,
  practicedToolIds,
  bookmarkedToolIds,
  prevCategory,
  nextCategory,
  onSelectCoreTool,
  onToggleBookmark,
  onJumpToPopulatedCategory,
}: CategoryViewProps) {
  const [directoryQuery, setDirectoryQuery] = useState('');
  const [selectedSubCat, setSelectedSubCat] = useState<string>('All');

  useEffect(() => {
    setDirectoryQuery('');
    setSelectedSubCat('All');
  }, [category.id]);

  const subCategories = useMemo(() => {
    const unique = Array.from(
      new Set(content.directoryTools.map((t) => t.subCategory))
    );
    return ['All', ...unique];
  }, [content.directoryTools]);

  const filteredDirectory = useMemo(() => {
    const q = directoryQuery.trim().toLowerCase();
    return content.directoryTools.filter((tool) => {
      const subOk =
        selectedSubCat === 'All' || tool.subCategory === selectedSubCat;
      if (!subOk) return false;
      if (!q) return true;
      return (
        tool.command.toLowerCase().includes(q) ||
        (tool.displayName?.toLowerCase().includes(q) ?? false) ||
        tool.subCategory.toLowerCase().includes(q) ||
        tool.description.en.toLowerCase().includes(q) ||
        tool.description.hinglish.toLowerCase().includes(q)
      );
    });
  }, [content.directoryTools, directoryQuery, selectedSubCat]);

  const totalCount =
    category.plannedCoreTools.length + category.plannedDirectoryTools.length;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-7 pb-20 space-y-10">
      {/* Category Header */}
      <div className="pb-6 border-b border-[#27272A] space-y-3">
        <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
          <CategoryIcon name={category.iconName} className="w-4 h-4 text-red-500" />
          <span className="font-mono tabular-nums text-zinc-300">
            Category {String(category.number).padStart(2, '0')} · Cat 00–13
          </span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">
            {category.plannedCoreTools.length} Core Lab Guides
          </span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">
            {category.plannedDirectoryTools.length} Official Directory Tools
          </span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums text-zinc-300 font-medium">
            {totalCount} Total
          </span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-100">
          {category.name}
        </h1>

        <p className="text-sm sm:text-base text-zinc-400 max-w-3xl leading-relaxed">
          {category.description[language]}
        </p>
      </div>

      {/* Upcoming Batch Blueprint State for Categories 3–13 until user says "Continue" */}
      {!content.isPopulated ? (
        <div className="p-6 sm:p-8 rounded-xl bg-[#121216] border border-[#27272A] space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-red-400">
                <Layers className="w-4 h-4" />
                <span>Modular Batch Ready ({category.dataModuleFile})</span>
              </div>
              <h2 className="text-xl font-bold text-zinc-100">
                {language === 'en'
                  ? `Scheduled Tool Inventory for ${category.name}`
                  : `${category.name} Ke Planned Tools Ready Hain`}
              </h2>
              <p className="text-sm text-zinc-400 leading-relaxed">
                {language === 'en'
                  ? `To guarantee unabbreviated 6-section guides with zero truncation, Categories 1 & 2 are live first. Reply "Continue" in chat to populate ${category.dataModuleFile} with all ${category.plannedCoreTools.length} deep study guides and ${category.plannedDirectoryTools.length} directory references.`
                  : `Zero truncation aur complete 6-section guides ke liye pehle Categories 1 aur 2 live kiye gaye hain. Chat mein "Continue" likho taaki ${category.dataModuleFile} ke saare ${totalCount} tools populate ho sakein.`}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => onJumpToPopulatedCategory('cat1-recon')}
                className="px-4 py-2 text-xs font-semibold text-white bg-red-600 hover:bg-red-500 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                Explore Cat 01: Recon
              </button>
              <button
                type="button"
                onClick={() => onJumpToPopulatedCategory('cat2-vuln')}
                className="px-4 py-2 text-xs font-semibold text-zinc-200 bg-[#1A1A22] hover:bg-[#23232E] border border-[#27272A] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                Explore Cat 02: Vuln Audit
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-[#27272A]">
            <div className="space-y-3">
              <h3 className="text-xs font-semibold text-zinc-300">
                Tier A — Core 6-Section Study Guides ({category.plannedCoreTools.length})
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.plannedCoreTools.map((cmd) => (
                  <a
                    key={cmd}
                    href={buildYouTubeUrl(cmd, language === 'hinglish' ? 'hi' : 'en')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#09090B] border border-[#27272A] hover:border-red-500/50 font-mono text-xs text-red-300 transition-colors"
                    title={`Search YouTube tutorials for ${cmd}`}
                  >
                    <span>{cmd}</span>
                    <ExternalLink className="w-3 h-3 text-zinc-500" />
                  </a>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="text-xs font-semibold text-zinc-300">
                Tier B — Official Directory Coverage ({category.plannedDirectoryTools.length})
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.plannedDirectoryTools.map((cmd) => (
                  <a
                    key={cmd}
                    href={buildYouTubeUrl(cmd, language === 'hinglish' ? 'hi' : 'en')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#09090B] border border-[#27272A] hover:border-zinc-500 font-mono text-xs text-zinc-300 transition-colors"
                    title={`Search YouTube tutorials for ${cmd}`}
                  >
                    <span>{cmd}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <>
          {/* ============================================================
              TIER A: CORE LAB & AUDITING UTILITIES
          ============================================================ */}
          <section className="space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div className="space-y-1">
                <h2 className="text-lg sm:text-xl font-bold text-zinc-100">
                  Tier A: Core Lab &amp; Auditing Utilities
                </h2>
                <p className="text-xs sm:text-sm text-zinc-400">
                  {language === 'en'
                    ? 'Click any utility below to open its 6-section beginner study guide and interactive lab terminal.'
                    : 'Kisi bhi tool par click karo bhai—uska poora 6-section study guide aur interactive lab terminal khul jayega.'}
                </p>
              </div>
              <span className="text-xs font-mono text-zinc-500 tabular-nums">
                {content.coreTools.length} Deep Guides
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {content.coreTools.map((tool) => {
                const practiced = practicedToolIds.includes(tool.id);
                const bookmarked = bookmarkedToolIds.includes(tool.id);

                return (
                  <div
                    key={tool.id}
                    className="group rounded-xl bg-[#121216] border border-[#27272A] hover:border-red-500/50 transition-colors flex flex-col justify-between p-5 space-y-4"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 text-xs text-zinc-400">
                            <span className="truncate">{tool.subCategory}</span>
                            <span aria-hidden="true">·</span>
                            <span className="shrink-0">{tool.difficulty}</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => onSelectCoreTool(tool)}
                            className="mt-1 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 rounded"
                          >
                            <div className="flex items-baseline gap-2 flex-wrap">
                              <span className="font-mono text-base font-bold text-red-400 group-hover:text-red-300 transition-colors">
                                {tool.command}
                              </span>
                              {tool.displayName.toLowerCase() !==
                                tool.command.toLowerCase() && (
                                <span className="text-xs font-medium text-zinc-300">
                                  {tool.displayName}
                                </span>
                              )}
                            </div>
                          </button>
                        </div>

                        <div className="flex items-center gap-1 shrink-0">
                          {practiced && (
                            <span
                              className="inline-flex items-center justify-center w-7 h-7 rounded-md text-emerald-400"
                              title="Practiced in Lab"
                            >
                              <CheckCircle2 className="w-4 h-4" />
                            </span>
                          )}
                          <button
                            type="button"
                            onClick={() => onToggleBookmark(tool.id)}
                            className={`inline-flex items-center justify-center w-7 h-7 rounded-md transition-colors cursor-pointer ${
                              bookmarked
                                ? 'text-amber-400 hover:bg-amber-500/10'
                                : 'text-zinc-500 hover:text-zinc-200 hover:bg-[#1C1C24]'
                            }`}
                            aria-label={`Bookmark ${tool.command}`}
                            title={bookmarked ? 'Remove bookmark' : 'Bookmark tool'}
                          >
                            <Bookmark
                              className={`w-4 h-4 ${
                                bookmarked ? 'fill-amber-400' : ''
                              }`}
                            />
                          </button>
                        </div>
                      </div>

                      <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed line-clamp-3">
                        {tool.summary[language]}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#27272A] flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] text-zinc-500 tabular-nums">
                        {tool.flags.length} flags · 3 lab runs
                      </span>

                      <button
                        type="button"
                        onClick={() => onSelectCoreTool(tool)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-200 group-hover:text-red-400 transition-colors whitespace-nowrap cursor-pointer"
                      >
                        <span>
                          {language === 'en' ? 'Open Study Guide' : 'Guide Kholo'}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* ============================================================
              TIER B: COMPLETE OFFICIAL CATEGORY DIRECTORY
          ============================================================ */}
          <section className="space-y-5 pt-4 border-t border-[#27272A]">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-1">
                <h2 className="text-lg sm:text-xl font-bold text-zinc-100">
                  Tier B: Complete Official Category Directory
                </h2>
                <p className="text-xs sm:text-sm text-zinc-400">
                  {language === 'en'
                    ? `All ${content.directoryTools.length} remaining official Kali Linux utilities in ${category.name} with quick plain-language descriptions and tutorials.`
                    : `${category.name} ke baaqi sabhi ${content.directoryTools.length} official Kali tools—short Hinglish summary aur YouTube tutorial link ke saath.`}
                </p>
              </div>

              <div className="relative w-full md:w-72 shrink-0">
                <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={directoryQuery}
                  onChange={(e) => setDirectoryQuery(e.target.value)}
                  placeholder={
                    language === 'en'
                      ? 'Filter directory tools...'
                      : 'Directory tools filter karo...'
                  }
                  aria-label="Filter category directory tools"
                  className="w-full h-9 pl-9 pr-3 rounded-lg bg-[#121216] border border-[#27272A] text-xs text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-red-500/70"
                />
              </div>
            </div>

            {/* Interactive Sub-Category Filter Buttons */}
            {subCategories.length > 2 && (
              <div className="flex flex-wrap items-center gap-1.5">
                {subCategories.map((sub) => {
                  const active = selectedSubCat === sub;
                  return (
                    <button
                      key={sub}
                      type="button"
                      onClick={() => setSelectedSubCat(sub)}
                      className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                        active
                          ? 'bg-red-600 text-white'
                          : 'bg-[#121216] border border-[#27272A] text-zinc-400 hover:text-zinc-100 hover:border-zinc-500'
                      }`}
                    >
                      {sub}
                    </button>
                  );
                })}
              </div>
            )}

            {filteredDirectory.length === 0 ? (
              <div className="p-8 rounded-xl bg-[#121216] border border-[#27272A] text-center space-y-2">
                <p className="text-sm text-zinc-300">
                  {language === 'en'
                    ? `No directory tools matched "${directoryQuery}".`
                    : `Bhai, "${directoryQuery}" se koi directory tool nahi mila.`}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setDirectoryQuery('');
                    setSelectedSubCat('All');
                  }}
                  className="text-xs font-semibold text-red-400 hover:text-red-300 cursor-pointer"
                >
                  Reset directory filter
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {filteredDirectory.map((item) => {
                  const bookmarked = bookmarkedToolIds.includes(item.id);
                  return (
                    <div
                      key={item.id}
                      className="p-4 rounded-xl bg-[#121216] border border-[#27272A] hover:border-zinc-600 transition-colors flex flex-col justify-between space-y-3"
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <code className="font-mono text-sm font-bold text-zinc-100">
                              {item.displayName ?? item.command}
                            </code>
                            <p className="text-[11px] text-zinc-500 mt-0.5 truncate">
                              {item.subCategory}
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() => onToggleBookmark(item.id)}
                            className={`p-1 rounded transition-colors cursor-pointer shrink-0 ${
                              bookmarked
                                ? 'text-amber-400'
                                : 'text-zinc-600 hover:text-zinc-300'
                            }`}
                            aria-label={`Bookmark ${item.command}`}
                          >
                            <Bookmark
                              className={`w-3.5 h-3.5 ${
                                bookmarked ? 'fill-amber-400' : ''
                              }`}
                            />
                          </button>
                        </div>

                        <p className="text-xs text-zinc-400 leading-relaxed">
                          {item.description[language]}
                        </p>
                      </div>

                      <div className="pt-2 border-t border-[#27272A]/80 flex items-center justify-between gap-2">
                        <a
                          href={buildYouTubeUrl(
                            item.youtubeQueryTool,
                            language === 'hinglish' ? 'hi' : 'en'
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-red-400 hover:text-red-300 transition-colors whitespace-nowrap"
                        >
                          <Youtube className="w-3.5 h-3.5 shrink-0" />
                          <span>
                            {language === 'hinglish'
                              ? 'Watch Hindi Tutorial'
                              : 'YouTube Tutorial'}
                          </span>
                          <ExternalLink className="w-3 h-3 opacity-70" />
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        </>
      )}

      {/* ============================================================
          SEAMLESS PREVIOUS / NEXT CATEGORY NAVIGATION
      ============================================================ */}
      <nav
        aria-label="Category pagination"
        className="pt-8 border-t border-[#27272A] space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs text-zinc-400">
            <span className="font-medium text-zinc-200">
              {language === 'en' ? 'Continue to Next Category' : 'Agli Category Padho'}
            </span>
            <span className="mx-2 text-zinc-600">·</span>
            <span className="font-mono tabular-nums">
              Cat {String(category.number).padStart(2, '0')} / 13
            </span>
          </span>

          {content.coreTools.length > 0 && (
            <button
              type="button"
              onClick={() => onSelectCoreTool(content.coreTools[0])}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-400 hover:text-red-300 transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>
                {language === 'en'
                  ? `Start 1st Study Guide (${content.coreTools[0].command})`
                  : `Pehla Study Guide Shuru Karo (${content.coreTools[0].command})`}
              </span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {prevCategory ? (
            <button
              type="button"
              onClick={() => onJumpToPopulatedCategory(prevCategory.id)}
              className="group p-4 rounded-xl bg-[#121216] border border-[#27272A] hover:border-zinc-500 transition-colors text-left flex items-center gap-3.5 cursor-pointer"
            >
              <div className="w-9 h-9 rounded-lg bg-[#1A1A22] border border-[#27272A] flex items-center justify-center text-zinc-400 group-hover:text-zinc-100 shrink-0 transition-colors">
                <ArrowLeft className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] text-zinc-500">
                  {language === 'en' ? 'Previous Category' : 'Pichhli Category'} ·{' '}
                  <span className="font-mono tabular-nums">
                    {String(prevCategory.number).padStart(2, '0')}
                  </span>
                </p>
                <p className="mt-0.5 text-sm font-semibold text-zinc-200 group-hover:text-white truncate">
                  {prevCategory.name}
                </p>
              </div>
            </button>
          ) : (
            <div className="hidden sm:block" />
          )}

          {nextCategory ? (
            <button
              type="button"
              onClick={() => onJumpToPopulatedCategory(nextCategory.id)}
              className="group p-4 rounded-xl bg-[#121216] border border-red-500/35 hover:border-red-500 transition-colors text-right flex items-center justify-end gap-3.5 cursor-pointer"
            >
              <div className="min-w-0">
                <p className="text-[11px] text-red-400 font-medium">
                  {language === 'en' ? 'Next Category' : 'Agli Category'} ·{' '}
                  <span className="font-mono tabular-nums">
                    {String(nextCategory.number).padStart(2, '0')}
                  </span>
                </p>
                <p className="mt-0.5 text-sm font-semibold text-zinc-100 group-hover:text-white truncate">
                  {nextCategory.name}
                </p>
              </div>
              <div className="w-9 h-9 rounded-lg bg-red-600/15 border border-red-500/40 flex items-center justify-center text-red-400 group-hover:bg-red-600 group-hover:text-white shrink-0 transition-colors">
                <ArrowRight className="w-4 h-4" />
              </div>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onJumpToPopulatedCategory('cat0-linux')}
              className="group p-4 rounded-xl bg-[#121216] border border-[#27272A] hover:border-zinc-500 transition-colors text-right flex items-center justify-end gap-3.5 cursor-pointer"
            >
              <div className="min-w-0">
                <p className="text-[11px] text-emerald-400 font-medium">
                  {language === 'en' ? 'All Categories Covered (00–13)' : 'Sabhi Categories (00–13) Complete'}
                </p>
                <p className="mt-0.5 text-sm font-semibold text-zinc-100 truncate">
                  {language === 'en'
                    ? 'Return to Category 00: Linux Basics'
                    : 'Category 00 (Linux Basics) Par Wapas Jao'}
                </p>
              </div>
              <div className="w-9 h-9 rounded-lg bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center text-emerald-400 shrink-0">
                <CheckCircle2 className="w-4 h-4" />
              </div>
            </button>
          )}
        </div>
      </nav>
    </div>
  );
}
