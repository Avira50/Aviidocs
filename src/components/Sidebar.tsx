import {
  Award,
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  X,
} from 'lucide-react';
import { CATEGORIES, TOTAL_ALL_TOOLS } from '../data/categories';
import { CATEGORY_CONTENT_MAP } from '../data';
import { Language } from '../types/kali';
import { CategoryIcon } from './CategoryIcon';

interface SidebarProps {
  selectedCategoryId: string;
  isWelcomeActive: boolean;
  collapsed: boolean;
  mobileOpen: boolean;
  language: Language;
  practicedCount: number;
  bookmarkedCount: number;
  onToggleCollapse: () => void;
  onCloseMobile: () => void;
  onSelectCategory: (categoryId: string) => void;
  onOpenWelcome: () => void;
  onOpenProgress: () => void;
}

export function Sidebar({
  selectedCategoryId,
  isWelcomeActive,
  collapsed,
  mobileOpen,
  language,
  practicedCount,
  bookmarkedCount,
  onToggleCollapse,
  onCloseMobile,
  onSelectCategory,
  onOpenWelcome,
  onOpenProgress,
}: SidebarProps) {
  const renderNavList = (isCollapsed: boolean) => (
    <div className="flex flex-col h-full">
      {/* Sidebar Header */}
      <div
        className={`flex items-center justify-between px-3.5 py-3 border-b border-[#27272A] ${
          isCollapsed ? 'justify-center px-2' : ''
        }`}
      >
        {!isCollapsed && (
          <div className="min-w-0">
            <p className="text-xs font-semibold text-zinc-200 truncate">
              Cat 00 + 13 Kali Categories
            </p>
            <p className="text-[11px] text-zinc-500 tabular-nums">
              {TOTAL_ALL_TOOLS} tools indexed
            </p>
          </div>
        )}

        <button
          type="button"
          onClick={onToggleCollapse}
          className="hidden lg:inline-flex items-center justify-center w-8 h-8 rounded-md text-zinc-400 hover:text-zinc-100 hover:bg-[#1A1A22] transition-colors cursor-pointer shrink-0"
          title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {isCollapsed ? (
            <ChevronRight className="w-4 h-4" />
          ) : (
            <ChevronLeft className="w-4 h-4" />
          )}
        </button>

        <button
          type="button"
          onClick={onCloseMobile}
          className="lg:hidden inline-flex items-center justify-center w-8 h-8 rounded-md text-zinc-400 hover:text-zinc-100 hover:bg-[#1A1A22] cursor-pointer"
          aria-label="Close sidebar"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Category List */}
      <nav
        className="flex-1 overflow-y-auto py-2 px-2 space-y-0.5"
        aria-label="Kali Linux Tool Categories"
      >
        <button
          type="button"
          onClick={() => {
            onOpenWelcome();
            onCloseMobile();
          }}
          title={
            isCollapsed
              ? language === 'en'
                ? 'Welcome / Start Here'
                : 'Welcome / Yahan Se Shuru Karo'
              : undefined
          }
          className={`w-full flex items-center gap-2.5 rounded-lg transition-colors text-left cursor-pointer mb-1.5 ${
            isCollapsed ? 'justify-center px-2 py-2.5' : 'px-2.5 py-2'
          } ${
            isWelcomeActive
              ? 'bg-red-600/12 text-red-200 border border-red-500/30'
              : 'text-zinc-300 hover:text-zinc-100 hover:bg-[#15151B] border border-transparent'
          }`}
        >
          <Sparkles className="w-4 h-4 text-red-400 shrink-0" />
          {!isCollapsed && (
            <span className="text-xs font-semibold truncate">
              {language === 'en'
                ? 'Welcome / Start Here'
                : 'Welcome / Start Here'}
            </span>
          )}
        </button>

        {!isCollapsed && (
          <div className="px-2.5 pt-1 pb-1 text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
            {language === 'en' ? 'Categories 00–13' : 'Categories 00–13'}
          </div>
        )}

        {CATEGORIES.map((cat) => {
          const isActive = cat.id === selectedCategoryId;
          const totalCount =
            cat.plannedCoreTools.length + cat.plannedDirectoryTools.length;
          const populated = CATEGORY_CONTENT_MAP[cat.id]?.isPopulated ?? false;

          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                onSelectCategory(cat.id);
                onCloseMobile();
              }}
              title={isCollapsed ? `${cat.number}. ${cat.name} (${totalCount})` : undefined}
              className={`w-full flex items-center gap-2.5 rounded-lg transition-colors text-left cursor-pointer ${
                isCollapsed ? 'justify-center px-2 py-2.5' : 'px-2.5 py-2'
              } ${
                isActive
                  ? 'bg-red-600/15 text-zinc-100 border border-red-500/35'
                  : 'text-zinc-400 hover:text-zinc-100 hover:bg-[#15151B] border border-transparent'
              }`}
            >
              <CategoryIcon
                name={cat.iconName}
                className={`w-4 h-4 shrink-0 ${
                  isActive ? 'text-red-400' : populated ? 'text-zinc-300' : 'text-zinc-500'
                }`}
              />

              {!isCollapsed && (
                <>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="font-mono text-[10px] text-zinc-500 tabular-nums shrink-0">
                        {String(cat.number).padStart(2, '0')}
                      </span>
                      <span
                        className={`text-xs font-medium truncate ${
                          isActive
                            ? 'text-zinc-100 font-semibold'
                            : populated
                            ? 'text-zinc-200'
                            : 'text-zinc-400'
                        }`}
                      >
                        {cat.shortName}
                      </span>
                    </div>
                  </div>

                  <span
                    className={`font-mono text-[11px] tabular-nums shrink-0 ${
                      isActive
                        ? 'text-red-300'
                        : populated
                        ? 'text-zinc-400'
                        : 'text-zinc-600'
                    }`}
                  >
                    {totalCount}
                  </span>
                </>
              )}
            </button>
          );
        })}
      </nav>

      {/* Sidebar Bottom Quick Summary */}
      {!isCollapsed && (
        <div className="p-3 border-t border-[#27272A] space-y-2">
          <button
            type="button"
            onClick={() => {
              onOpenProgress();
              onCloseMobile();
            }}
            className="w-full flex items-center justify-between px-3 py-2 rounded-lg bg-[#121216] border border-[#27272A] hover:border-zinc-600 text-xs transition-colors cursor-pointer"
          >
            <span className="inline-flex items-center gap-2 text-zinc-300 font-medium">
              <Award className="w-3.5 h-3.5 text-red-400" />
              {language === 'en' ? 'My Study Log' : 'Mera Study Log'}
            </span>
            <span className="inline-flex items-center gap-2 text-[11px] text-zinc-400 font-mono tabular-nums">
              <span>{practicedCount}</span>
              <span className="text-zinc-600">/</span>
              <span className="inline-flex items-center gap-0.5">
                <Bookmark className="w-3 h-3" />
                {bookmarkedCount}
              </span>
            </span>
          </button>

          <p className="text-[11px] text-zinc-500 leading-snug px-1">
            {language === 'en'
              ? 'Authorized home labs only. Examples use RFC-5737 IPs & lab.local.'
              : 'Bhai ispe dhyan dena: sirf apne local home lab (RFC-5737 & lab.local) par practice karo.'}
          </p>
        </div>
      )}
    </div>
  );

  return (
    <>
      {/* Desktop Sticky Sidebar */}
      <aside
        className={`hidden lg:block shrink-0 border-r border-[#27272A] bg-[#0B0B0E] sticky top-16 h-[calc(100vh-4rem)] transition-all duration-200 ${
          collapsed ? 'w-[64px]' : 'w-[272px]'
        }`}
      >
        {renderNavList(collapsed)}
      </aside>

      {/* Mobile Slide-Over Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/75 backdrop-blur-xs"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-72 max-w-[85vw] h-full bg-[#0B0B0E] border-r border-[#27272A] shadow-2xl">
            {renderNavList(false)}
          </aside>
        </div>
      )}
    </>
  );
}
