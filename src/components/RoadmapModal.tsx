import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Circle,
  Compass,
  ExternalLink,
  Flame,
  Layers,
  Trophy,
  X,
} from 'lucide-react';
import {
  ROADMAP_DAYS,
  ROADMAP_PHASES,
  ROADMAP_TIERS,
} from '../data/roadmap';
import { findCoreToolById } from '../data';
import { Language, RoadmapDay, RoadmapTier } from '../types/kali';

const ROADMAP_TIER_KEY = 'aviidocs_roadmap_tier_v1';

type TierView = RoadmapTier | 'all';

interface RoadmapModalProps {
  open: boolean;
  language: Language;
  completedDays: number[];
  onClose: () => void;
  onToggleDay: (day: number) => void;
  onJumpToToolOrCategory: (toolCommand: string, categoryId: string) => void;
}

const TIER_STYLES: Record<
  RoadmapTier,
  {
    activeBorder: string;
    activeBg: string;
    iconColor: string;
    barColor: string;
    tagColor: string;
  }
> = {
  beginner: {
    activeBorder: 'border-emerald-500/60',
    activeBg: 'bg-emerald-500/10',
    iconColor: 'text-emerald-400',
    barColor: 'bg-emerald-500',
    tagColor: 'text-emerald-400',
  },
  intermediate: {
    activeBorder: 'border-amber-500/60',
    activeBg: 'bg-amber-500/10',
    iconColor: 'text-amber-400',
    barColor: 'bg-amber-500',
    tagColor: 'text-amber-400',
  },
  pro: {
    activeBorder: 'border-red-500/60',
    activeBg: 'bg-red-600/12',
    iconColor: 'text-red-400',
    barColor: 'bg-red-500',
    tagColor: 'text-red-400',
  },
};

function TierIcon({ tier, className }: { tier: RoadmapTier; className?: string }) {
  if (tier === 'beginner') return <Compass className={className} />;
  if (tier === 'intermediate') return <Flame className={className} />;
  return <Trophy className={className} />;
}

export function RoadmapModal({
  open,
  language,
  completedDays,
  onClose,
  onToggleDay,
  onJumpToToolOrCategory,
}: RoadmapModalProps) {
  const [activeTier, setActiveTier] = useState<TierView>(() => {
    try {
      const saved = localStorage.getItem(ROADMAP_TIER_KEY);
      if (
        saved === 'beginner' ||
        saved === 'intermediate' ||
        saved === 'pro' ||
        saved === 'all'
      ) {
        return saved;
      }
    } catch {
      // Ignore storage errors
    }
    return 'beginner';
  });

  const [activePhase, setActivePhase] = useState<'ALL' | RoadmapDay['phase']>('ALL');
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      localStorage.setItem(ROADMAP_TIER_KEY, activeTier);
    } catch {
      // Ignore storage errors
    }
  }, [activeTier]);

  const tierDays = useMemo(() => {
    if (activeTier === 'all') return ROADMAP_DAYS;
    return ROADMAP_DAYS.filter((d) => d.tier === activeTier);
  }, [activeTier]);

  const availablePhases = useMemo(() => {
    const present = new Set(tierDays.map((d) => d.phase));
    return ROADMAP_PHASES.filter((p) => present.has(p.id));
  }, [tierDays]);

  useEffect(() => {
    if (
      activePhase !== 'ALL' &&
      !availablePhases.some((p) => p.id === activePhase)
    ) {
      setActivePhase('ALL');
    }
  }, [activePhase, availablePhases]);

  const filteredDays = useMemo(() => {
    if (activePhase === 'ALL') return tierDays;
    return tierDays.filter((d) => d.phase === activePhase);
  }, [tierDays, activePhase]);

  if (!open) return null;

  const overallPct = Math.round((completedDays.length / ROADMAP_DAYS.length) * 100);
  const currentTierMeta =
    activeTier === 'all'
      ? null
      : ROADMAP_TIERS.find((t) => t.id === activeTier) ?? null;

  const nextTierMeta =
    activeTier === 'beginner'
      ? ROADMAP_TIERS[1]
      : activeTier === 'intermediate'
      ? ROADMAP_TIERS[2]
      : null;

  const handleSelectTier = (tier: TierView) => {
    setActiveTier(tier);
    setActivePhase('ALL');
    listRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="roadmap-modal-title"
    >
      <div className="w-full max-w-4xl max-h-[90vh] rounded-xl bg-[#0D0D11] border border-[#27272A] shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-5 sm:px-6 py-4 border-b border-[#27272A] bg-[#121216] flex items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-xs text-red-400 font-semibold">
              <Calendar className="w-4 h-4" />
              <span>
                {language === 'en' ? '3-Level Study Roadmap' : '3-Level Study Roadmap'}
              </span>
              <span className="text-zinc-600">·</span>
              <span className="text-zinc-400 font-mono tabular-nums">
                {completedDays.length} / 30 Days ({overallPct}%)
              </span>
            </div>
            <h2
              id="roadmap-modal-title"
              className="text-lg sm:text-xl font-bold text-zinc-100"
            >
              {language === 'en'
                ? '30-Day Cybersecurity Lab Roadmap'
                : '30-Day Roadmap — Apna Level Chuno Bhai'}
            </h2>
            <p className="text-xs text-zinc-400">
              {language === 'en'
                ? 'Pick the track that matches your current experience: Absolute Beginner, Little Knowledge, or Pro Track.'
                : 'Apne current level ke hisaab se track chuno: bilkul zero se ho, thoda pata hai, ya seedha pro level par jana hai.'}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-[#1D1D25] transition-colors cursor-pointer shrink-0"
            aria-label="Close 30-day roadmap"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 3-Part Level Selector + Scoped Phase Filters */}
        <div className="px-5 sm:px-6 py-3.5 border-b border-[#27272A] space-y-3 bg-[#0B0B0F]">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {ROADMAP_TIERS.map((tier, idx) => {
              const daysInTier = ROADMAP_DAYS.filter((d) => d.tier === tier.id);
              const doneInTier = daysInTier.filter((d) =>
                completedDays.includes(d.day)
              ).length;
              const tierPct = Math.round((doneInTier / daysInTier.length) * 100);
              const isSelected = activeTier === tier.id;
              const style = TIER_STYLES[tier.id];

              return (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => handleSelectTier(tier.id)}
                  className={`p-3 rounded-lg border text-left transition-colors cursor-pointer space-y-2 ${
                    isSelected
                      ? `${style.activeBg} ${style.activeBorder}`
                      : 'bg-[#121216] border-[#27272A] hover:border-zinc-600'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <TierIcon
                        tier={tier.id}
                        className={`w-4 h-4 shrink-0 ${style.iconColor}`}
                      />
                      <span className="text-[11px] font-mono text-zinc-400 tabular-nums shrink-0">
                        Part {idx + 1} · {tier.daysLabel}
                      </span>
                    </div>
                    <span className="font-mono text-[11px] font-semibold text-zinc-300 tabular-nums shrink-0">
                      {doneInTier}/{daysInTier.length}
                    </span>
                  </div>

                  <div>
                    <p className="text-xs sm:text-sm font-bold text-zinc-100 leading-tight">
                      {tier.title[language]}
                    </p>
                    <p className="text-[11px] text-zinc-400 mt-0.5 line-clamp-1">
                      {tier.audience[language]}
                    </p>
                  </div>

                  <div className="w-full h-1.5 rounded-full bg-zinc-800 overflow-hidden">
                    <div
                      className={`h-full transition-all duration-300 ${style.barColor}`}
                      style={{ width: `${tierPct}%` }}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Level Description + All 30 Days Switch */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pt-1">
            <p className="text-xs text-zinc-300 leading-relaxed">
              {currentTierMeta ? (
                <>
                  <span
                    className={`font-semibold mr-1.5 ${
                      TIER_STYLES[currentTierMeta.id].tagColor
                    }`}
                  >
                    {currentTierMeta.title[language]}:
                  </span>
                  {currentTierMeta.description[language]}
                </>
              ) : language === 'en' ? (
                'Showing all 30 days across Absolute Beginner, Little Knowledge, and Pro tracks.'
              ) : (
                'Abhi teeno levels ke poore 30 days ek saath dikh rahe hain bhai.'
              )}
            </p>

            <button
              type="button"
              onClick={() =>
                handleSelectTier(activeTier === 'all' ? 'beginner' : 'all')
              }
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
                activeTier === 'all'
                  ? 'bg-red-600 border-red-500 text-white'
                  : 'bg-[#121216] border-[#27272A] text-zinc-300 hover:text-white hover:border-zinc-500'
              }`}
            >
              <Layers className="w-3.5 h-3.5 shrink-0" />
              <span>
                {activeTier === 'all'
                  ? language === 'en'
                    ? 'Showing All 30 Days'
                    : 'All 30 Days On'
                  : language === 'en'
                  ? 'View All 30 Days'
                  : 'Saare 30 Days Dekho'}
              </span>
            </button>
          </div>

          {/* Phase Sub-Filters (scoped to active level) */}
          {availablePhases.length > 1 && (
            <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
              <button
                type="button"
                onClick={() => setActivePhase('ALL')}
                className={`px-2.5 py-1 rounded-md text-[11px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  activePhase === 'ALL'
                    ? 'bg-zinc-100 text-zinc-950 font-semibold'
                    : 'bg-[#121216] border border-[#27272A] text-zinc-400 hover:text-zinc-100'
                }`}
              >
                {activeTier === 'all'
                  ? language === 'en'
                    ? 'All Phases'
                    : 'Saare Phases'
                  : language === 'en'
                  ? `All ${currentTierMeta?.daysLabel}`
                  : `Poore ${currentTierMeta?.daysLabel}`}
              </button>
              {availablePhases.map((phase) => (
                <button
                  key={phase.id}
                  type="button"
                  onClick={() => setActivePhase(phase.id)}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    activePhase === phase.id
                      ? 'bg-zinc-100 text-zinc-950 font-semibold'
                      : 'bg-[#121216] border border-[#27272A] text-zinc-400 hover:text-zinc-100'
                  }`}
                >
                  {phase.id}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Day Cards List */}
        <div ref={listRef} className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-3">
          {filteredDays.map((item) => {
            const done = completedDays.includes(item.day);
            const itemTierStyle = TIER_STYLES[item.tier];
            const itemTierMeta = ROADMAP_TIERS.find((t) => t.id === item.tier);

            return (
              <div
                key={item.day}
                className={`p-4 rounded-xl border transition-colors ${
                  done
                    ? 'bg-[#111714] border-emerald-900/50'
                    : 'bg-[#121216] border-[#27272A]'
                }`}
              >
                <div className="flex items-start gap-3.5">
                  <button
                    type="button"
                    onClick={() => onToggleDay(item.day)}
                    className="mt-0.5 text-zinc-400 hover:text-emerald-400 transition-colors shrink-0 cursor-pointer"
                    aria-label={`Mark Day ${item.day} as ${done ? 'incomplete' : 'complete'}`}
                  >
                    {done ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                    ) : (
                      <Circle className="w-5 h-5" />
                    )}
                  </button>

                  <div className="flex-1 min-w-0 space-y-2">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div className="flex items-baseline gap-2 flex-wrap">
                        <span className="font-mono text-xs font-bold text-red-400 tabular-nums">
                          Day {String(item.day).padStart(2, '0')}
                        </span>
                        <h3
                          className={`text-sm font-semibold ${
                            done ? 'text-zinc-300 line-through' : 'text-zinc-100'
                          }`}
                        >
                          {item.title[language]}
                        </h3>
                      </div>

                      <div className="flex items-center gap-2 text-[11px]">
                        {activeTier === 'all' && itemTierMeta && (
                          <>
                            <span className={`font-semibold ${itemTierStyle.tagColor}`}>
                              {itemTierMeta.shortTitle[language]}
                            </span>
                            <span className="text-zinc-600">·</span>
                          </>
                        )}
                        <span className="text-zinc-500">{item.phase}</span>
                      </div>
                    </div>

                    <p className="text-xs text-zinc-300 leading-relaxed">
                      {item.objective[language]}
                    </p>

                    <p className="text-xs text-zinc-400">
                      <span className="font-semibold text-zinc-300">
                        {language === 'en' ? 'Lab Practice: ' : 'Lab Task: '}
                      </span>
                      {item.labTask[language]}
                    </p>

                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      {item.focusTools.map((cmd) => {
                        const isLive = Boolean(findCoreToolById(cmd));
                        return (
                          <button
                            key={cmd}
                            type="button"
                            onClick={() => {
                              onJumpToToolOrCategory(cmd, item.categoryId);
                              onClose();
                            }}
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md font-mono text-[11px] border transition-colors cursor-pointer ${
                              isLive
                                ? 'bg-red-600/15 border-red-500/40 text-red-300 hover:bg-red-600/25'
                                : 'bg-[#09090B] border-[#27272A] text-zinc-300 hover:border-zinc-500'
                            }`}
                          >
                            <span>{cmd}</span>
                            <ExternalLink className="w-2.5 h-2.5 opacity-70" />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Smooth Jump to Next Level */}
          {nextTierMeta && activePhase === 'ALL' && (
            <button
              type="button"
              onClick={() => handleSelectTier(nextTierMeta.id)}
              className="w-full mt-2 p-4 rounded-xl bg-[#121216] border border-[#27272A] hover:border-red-500/50 transition-colors flex items-center justify-between gap-4 text-left cursor-pointer group"
            >
              <div className="min-w-0">
                <p className="text-[11px] text-zinc-400">
                  {language === 'en'
                    ? 'Ready for the next level?'
                    : 'Yeh level clear ho gaya bhai? Agle track par chalo!'}
                </p>
                <p className="text-sm font-bold text-zinc-100 group-hover:text-white mt-0.5">
                  {nextTierMeta.title[language]}{' '}
                  <span className="font-mono text-xs font-normal text-zinc-400">
                    ({nextTierMeta.daysLabel})
                  </span>
                </p>
              </div>
              <div className="w-9 h-9 rounded-lg bg-red-600/15 border border-red-500/40 flex items-center justify-center text-red-400 group-hover:bg-red-600 group-hover:text-white shrink-0 transition-colors">
                <ArrowRight className="w-4 h-4" />
              </div>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
