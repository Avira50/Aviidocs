import { useState } from 'react';
import {
  Award,
  Bookmark,
  CheckCircle2,
  RotateCcw,
  X,
} from 'lucide-react';
import {
  ALL_POPULATED_CORE_TOOLS,
  ALL_POPULATED_DIRECTORY_TOOLS,
} from '../data';
import { TOTAL_CORE_TOOLS } from '../data/categories';
import { ROADMAP_DAYS, ROADMAP_TIERS } from '../data/roadmap';
import { Language, UserProgress } from '../types/kali';

interface ProgressModalProps {
  open: boolean;
  language: Language;
  progress: UserProgress;
  onClose: () => void;
  onJumpToTool: (toolId: string, categoryId: string, isCore: boolean) => void;
  onResetProgress: () => void;
}

export function ProgressModal({
  open,
  language,
  progress,
  onClose,
  onJumpToTool,
  onResetProgress,
}: ProgressModalProps) {
  const [confirmReset, setConfirmReset] = useState(false);

  if (!open) return null;

  const practicedCore = ALL_POPULATED_CORE_TOOLS.filter((t) =>
    progress.practicedToolIds.includes(t.id)
  );

  const bookmarkedCore = ALL_POPULATED_CORE_TOOLS.filter((t) =>
    progress.bookmarkedToolIds.includes(t.id)
  );

  const bookmarkedDir = ALL_POPULATED_DIRECTORY_TOOLS.filter((t) =>
    progress.bookmarkedToolIds.includes(t.id)
  );

  const pct = Math.min(
    100,
    Math.round((progress.practicedToolIds.length / TOTAL_CORE_TOOLS) * 100)
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="progress-modal-title"
    >
      <div className="w-full max-w-2xl max-h-[85vh] rounded-xl bg-[#0D0D11] border border-[#27272A] shadow-2xl flex flex-col overflow-hidden">
        <div className="px-6 py-4 border-b border-[#27272A] bg-[#121216] flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <Award className="w-5 h-5 text-red-500" />
            <h2
              id="progress-modal-title"
              className="text-lg font-bold text-zinc-100"
            >
              {language === 'en'
                ? 'Lab Progress & Saved Bookmarks'
                : 'Lab Progress aur Saved Bookmarks'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-[#1D1D25] cursor-pointer"
            aria-label="Close progress modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Summary Stats */}
          <div className="grid grid-cols-3 gap-3">
            <div className="p-4 rounded-xl bg-[#121216] border border-[#27272A]">
              <p className="text-xs text-zinc-400">Practiced Core Tools</p>
              <p className="text-2xl font-bold font-mono tabular-nums text-zinc-100 mt-1">
                {progress.practicedToolIds.length}
                <span className="text-sm font-normal text-zinc-500">
                  /{TOTAL_CORE_TOOLS}
                </span>
              </p>
            </div>
            <div className="p-4 rounded-xl bg-[#121216] border border-[#27272A]">
              <p className="text-xs text-zinc-400">Bookmarked Tools</p>
              <p className="text-2xl font-bold font-mono tabular-nums text-amber-300 mt-1">
                {progress.bookmarkedToolIds.length}
              </p>
            </div>
            <div className="p-4 rounded-xl bg-[#121216] border border-[#27272A]">
              <p className="text-xs text-zinc-400">Roadmap Days</p>
              <p className="text-2xl font-bold font-mono tabular-nums text-emerald-400 mt-1">
                {progress.completedRoadmapDays.length}
                <span className="text-sm font-normal text-zinc-500">/30</span>
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[10px] font-mono text-zinc-500 tabular-nums">
                {ROADMAP_TIERS.map((tier) => {
                  const total = ROADMAP_DAYS.filter((d) => d.tier === tier.id).length;
                  const done = ROADMAP_DAYS.filter(
                    (d) =>
                      d.tier === tier.id &&
                      progress.completedRoadmapDays.includes(d.day)
                  ).length;
                  return (
                    <span key={tier.id}>
                      {tier.shortTitle.en.slice(0, 3)} {done}/{total}
                    </span>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs text-zinc-400 tabular-nums">
              <span>Overall Core Curriculum Mastery</span>
              <span className="font-mono text-zinc-200">{pct}%</span>
            </div>
            <div className="w-full h-2 rounded-full bg-zinc-800 overflow-hidden">
              <div
                className="h-full bg-red-500 transition-all duration-300"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>

          {/* Practiced List */}
          <div className="space-y-2.5">
            <h3 className="text-xs font-semibold text-zinc-300 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Practiced Utilities ({practicedCore.length})</span>
            </h3>
            {practicedCore.length === 0 ? (
              <p className="text-xs text-zinc-500">
                {language === 'en'
                  ? 'Run a command in any Simulated Terminal or click "Mark as Practiced" to log progress.'
                  : 'Bhai, kisi bhi Simulated Terminal mein command chalao ya "Practiced Mark Karo" dabao—progress save ho jayega.'}
              </p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {practicedCore.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => {
                      onJumpToTool(t.id, t.categoryId, true);
                      onClose();
                    }}
                    className="px-3 py-1.5 rounded-lg bg-[#121216] border border-emerald-800/50 hover:border-emerald-500 font-mono text-xs text-emerald-300 cursor-pointer"
                  >
                    {t.command}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Bookmarks List */}
          <div className="space-y-2.5">
            <h3 className="text-xs font-semibold text-zinc-300 flex items-center gap-1.5">
              <Bookmark className="w-4 h-4 text-amber-400" />
              <span>
                Bookmarked Tools ({bookmarkedCore.length + bookmarkedDir.length})
              </span>
            </h3>
            {bookmarkedCore.length + bookmarkedDir.length === 0 ? (
              <p className="text-xs text-zinc-500">
                {language === 'en'
                  ? 'Bookmark tools you want to revisit quickly before lab exams or assignments.'
                  : 'Lab exam ya viva se pehle fast revision ke liye apne favourite tools bookmark karo bhai!'}
              </p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {bookmarkedCore.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => {
                      onJumpToTool(t.id, t.categoryId, true);
                      onClose();
                    }}
                    className="px-3 py-1.5 rounded-lg bg-[#121216] border border-amber-800/50 hover:border-amber-400 font-mono text-xs text-amber-200 cursor-pointer"
                  >
                    {t.command}
                  </button>
                ))}
                {bookmarkedDir.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => {
                      onJumpToTool(t.id, t.categoryId, false);
                      onClose();
                    }}
                    className="px-3 py-1.5 rounded-lg bg-[#121216] border border-[#27272A] hover:border-zinc-500 font-mono text-xs text-zinc-300 cursor-pointer"
                  >
                    {t.command}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Footer with Inline Reset Confirmation */}
        <div className="px-6 py-3.5 border-t border-[#27272A] bg-[#121216] flex items-center justify-between gap-3">
          <span className="text-[11px] text-zinc-500">
            Saved automatically in browser localStorage
          </span>

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-red-400 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Progress</span>
            </button>
          ) : (
            <div className="flex items-center gap-2 text-xs">
              <span className="text-zinc-300">Clear all progress?</span>
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmReset(false);
                }}
                className="px-2.5 py-1 rounded bg-red-600 text-white font-semibold cursor-pointer"
              >
                Confirm
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-2.5 py-1 rounded bg-[#1F1F28] text-zinc-300 cursor-pointer"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
