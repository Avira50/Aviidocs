import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Lightbulb,
  Play,
  ShieldCheck,
  Terminal,
  Wrench,
  Youtube,
} from 'lucide-react';
import {
  buildTopicYouTubeUrl,
  buildYouTubeUrl,
  getCategoryMeta,
} from '../data';
import { CategoryMeta, CoreTool, LabExample, Language } from '../types/kali';
import { SimulatedTerminal } from './SimulatedTerminal';

interface ToolStudyGuideProps {
  tool: CoreTool;
  category: CategoryMeta;
  language: Language;
  isPracticed: boolean;
  isBookmarked: boolean;
  prevTool: CoreTool | null;
  nextTool: CoreTool | null;
  guidePosition: { current: number; total: number };
  onBack: () => void;
  onNavigateTool: (tool: CoreTool) => void;
  onTogglePracticed: (toolId: string) => void;
  onMarkPracticed: (toolId: string) => void;
  onToggleBookmarked: (toolId: string) => void;
}

export function ToolStudyGuide({
  tool,
  category,
  language,
  isPracticed,
  isBookmarked,
  prevTool,
  nextTool,
  guidePosition,
  onBack,
  onNavigateTool,
  onTogglePracticed,
  onMarkPracticed,
  onToggleBookmarked,
}: ToolStudyGuideProps) {
  const [activeRunRequest, setActiveRunRequest] = useState<{
    example: LabExample;
    nonce: number;
  } | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [selectedTokenIdx, setSelectedTokenIdx] = useState<number>(0);

  useEffect(() => {
    setActiveRunRequest(null);
    setSelectedTokenIdx(0);
    setCopiedId(null);
  }, [tool.id]);

  const handleCopyCommand = async (id: string, cmd: string) => {
    try {
      await navigator.clipboard.writeText(cmd);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  const handleRunInTerminal = (example: LabExample) => {
    setActiveRunRequest({ example, nonce: Date.now() });
  };

  const sectionAnchors = [
    { id: 'sec-overview', label: language === 'en' ? '1. Overview' : '1. Overview' },
    { id: 'sec-syntax', label: language === 'en' ? '2. Syntax & Flags' : '2. Syntax & Flags' },
    { id: 'sec-terminal', label: language === 'en' ? '3. Lab Terminal' : '3. Lab Terminal' },
    { id: 'sec-mistakes', label: language === 'en' ? '4. Mistakes' : '4. Galtiyan' },
    { id: 'sec-table', label: language === 'en' ? '5. Flag Table' : '5. Flag Table' },
    { id: 'sec-youtube', label: language === 'en' ? '6. Video Hub' : '6. Videos' },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-20 space-y-10">
      {/* Top Breadcrumb & Action Row */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-zinc-400">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1.5 text-zinc-300 hover:text-white font-medium transition-colors cursor-pointer whitespace-nowrap"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>
                {String(category.number).padStart(2, '0')}. {category.shortName}
              </span>
            </button>
            <span aria-hidden="true">/</span>
            <span className="font-mono text-red-400 font-semibold">{tool.command}</span>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => onToggleBookmarked(tool.id)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isBookmarked
                  ? 'bg-amber-500/15 border-amber-500/40 text-amber-300'
                  : 'bg-[#121216] border-[#27272A] text-zinc-300 hover:border-zinc-500 hover:text-white'
              }`}
            >
              <Bookmark
                className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-amber-300' : ''}`}
              />
              <span>
                {isBookmarked
                  ? language === 'en'
                    ? 'Bookmarked'
                    : 'Saved Hai'
                  : language === 'en'
                  ? 'Bookmark'
                  : 'Bookmark Karo'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => onTogglePracticed(tool.id)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isPracticed
                  ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                  : 'bg-red-600 border-red-500 text-white hover:bg-red-500'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>
                {isPracticed
                  ? language === 'en'
                    ? 'Practiced in Lab'
                    : 'Lab Practiced'
                  : language === 'en'
                  ? 'Mark as Practiced'
                  : 'Practiced Mark Karo'}
              </span>
            </button>
          </div>
        </div>

        {/* Hero Tool Title Block */}
        <div className="p-6 rounded-xl bg-[#121216] border border-[#27272A] space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-xs text-zinc-400">
                <span>{tool.subCategory}</span>
                <span aria-hidden="true">·</span>
                <span>{tool.difficulty} Level</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{tool.flags.length} Core Flags</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-100 flex flex-wrap items-baseline gap-3">
                <span>{tool.displayName}</span>
                <code className="text-lg sm:text-xl font-mono font-semibold text-red-400">
                  {tool.command}
                </code>
              </h1>
            </div>
          </div>

          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed max-w-3xl">
            {tool.summary[language]}
          </p>

          {/* Clean In-Page Section Jump Links */}
          <div className="pt-3 border-t border-[#27272A] flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
            {sectionAnchors.map((sec) => (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                className="text-zinc-400 hover:text-red-400 font-medium transition-colors whitespace-nowrap"
              >
                {sec.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* ============================================================
          SECTION 1: PLAIN-LANGUAGE OVERVIEW & REAL-WORLD ANALOGY
      ============================================================ */}
      <section id="sec-overview" className="scroll-mt-24 space-y-4">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-xl font-bold text-zinc-100">
            01.{' '}
            {language === 'en'
              ? 'Plain-Language Overview & Real-World Analogy'
              : 'Aasaan Bhasha Mein Overview aur Real-World Analogy'}
          </h2>
          <span className="text-xs text-zinc-500">
            {language === 'en' ? 'English Mode' : 'Hinglish Mode'}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 p-5 rounded-xl bg-[#121216] border border-[#27272A] space-y-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-zinc-200">
                <BookOpen className="w-4 h-4 text-red-400" />
                <span>
                  {language === 'en' ? 'What This Utility Does' : 'Yeh Tool Kya Karta Hai'}
                </span>
              </div>
              <p className="text-sm text-zinc-300 leading-relaxed">
                {tool.overview[language]}
              </p>
            </div>

            <div className="pt-4 border-t border-[#27272A] space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-zinc-200">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>
                  {language === 'en'
                    ? 'Authorized Lab & Defensive Auditing Role'
                    : 'Authorized Lab aur Defensive Audit Mein Use'}
                </span>
              </div>
              <p className="text-sm text-zinc-300 leading-relaxed">
                {tool.authorizedUse[language]}
              </p>
            </div>
          </div>

          <div className="p-5 rounded-xl bg-[#15151B] border border-[#27272A] flex flex-col justify-between space-y-4">
            <div className="space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-amber-300">
                <Lightbulb className="w-4 h-4" />
                <span>
                  {language === 'en' ? 'Everyday Analogy' : 'Real-Life Analogy'}
                </span>
              </div>
              <p className="text-sm text-zinc-200 leading-relaxed">
                {tool.analogy[language]}
              </p>
            </div>

            <div className="pt-3 border-t border-[#27272A] text-xs text-zinc-400">
              {language === 'en'
                ? 'Safe Lab Scope: Practice only on your isolated VMs (192.0.2.10 / lab.local).'
                : 'Bhai, ispe dhyan dena: sirf apne local VM (192.0.2.10 / lab.local) par practice karo.'}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 2: COMMAND SYNTAX & FLAG BREAKDOWN
      ============================================================ */}
      <section id="sec-syntax" className="scroll-mt-24 space-y-4">
        <h2 className="text-xl font-bold text-zinc-100">
          02.{' '}
          {language === 'en'
            ? 'Command Syntax & Flag Breakdown'
            : 'Command Syntax aur Important Flags Ki Samajh'}
        </h2>

        {/* Interactive Base Syntax Anatomy */}
        <div className="p-5 rounded-xl bg-[#121216] border border-[#27272A] space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold text-zinc-300">
              {language === 'en'
                ? 'Base Command Structure (Click any token to inspect)'
                : 'Base Command Structure (Kisi bhi hisse par click karo aur dekho)'}
            </span>
            <button
              type="button"
              onClick={() => handleCopyCommand('base-syntax', tool.baseSyntax)}
              className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-zinc-100 cursor-pointer"
            >
              {copiedId === 'base-syntax' ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy syntax</span>
                </>
              )}
            </button>
          </div>

          <div className="p-4 rounded-lg bg-[#09090B] border border-[#27272A] flex flex-wrap items-center gap-2 font-mono text-sm">
            <span className="text-zinc-500 select-none">$</span>
            {tool.syntaxBreakdown.map((item, idx) => {
              const active = selectedTokenIdx === idx;
              return (
                <button
                  key={`${item.token}-${idx}`}
                  type="button"
                  onClick={() => setSelectedTokenIdx(idx)}
                  className={`px-2.5 py-1 rounded-md border transition-colors cursor-pointer ${
                    active
                      ? 'bg-red-600/20 border-red-500/60 text-red-300 font-semibold'
                      : 'bg-[#121216] border-[#27272A] text-zinc-200 hover:border-zinc-500'
                  }`}
                >
                  {item.token}
                </button>
              );
            })}
          </div>

          {tool.syntaxBreakdown[selectedTokenIdx] && (
            <div className="flex flex-wrap items-baseline gap-2 text-sm text-zinc-300 pt-1">
              <code className="font-mono font-semibold text-red-400">
                {tool.syntaxBreakdown[selectedTokenIdx].token}
              </code>
              <span className="text-zinc-500">—</span>
              <span>{tool.syntaxBreakdown[selectedTokenIdx].role[language]}</span>
            </div>
          )}
        </div>

        {/* Visual Flag Breakdown Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {tool.flags.map((item) => (
            <div
              key={item.flag}
              className="p-4 rounded-xl bg-[#121216] border border-[#27272A] flex flex-col justify-between space-y-3"
            >
              <div className="space-y-1.5">
                <div className="flex items-baseline justify-between gap-2">
                  <code className="font-mono text-sm font-bold text-red-400">
                    {item.flag}
                  </code>
                  <span className="text-xs text-zinc-400 text-right">
                    {item.name}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                  {item.description[language]}
                </p>
              </div>
              {item.example && (
                <div className="pt-2.5 border-t border-[#27272A] font-mono text-[11px] text-zinc-400 truncate">
                  $ {item.example}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ============================================================
          SECTION 3: INTERACTIVE SIMULATED TERMINAL + 3 SAFE LAB EXAMPLES
      ============================================================ */}
      <section id="sec-terminal" className="scroll-mt-24 space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-xl font-bold text-zinc-100">
            03.{' '}
            {language === 'en'
              ? 'Interactive Simulated Terminal & 3 Safe Lab Examples'
              : 'Interactive Simulated Terminal aur 3 Safe Lab Examples'}
          </h2>
          <span className="text-xs text-zinc-400">
            {language === 'en'
              ? 'RFC-5737 Targets: 192.0.2.10 · lab.local'
              : 'Safe Lab Targets: 192.0.2.10 · lab.local'}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Left Column: 3 Safe Lab Example Cards */}
          <div className="lg:col-span-5 space-y-4 flex flex-col justify-between">
            {tool.labExamples.map((example, idx) => (
              <div
                key={example.id}
                className="p-4 rounded-xl bg-[#121216] border border-[#27272A] space-y-3 flex-1 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-zinc-200">
                      Example {idx + 1} · {example.level}
                    </span>
                  </div>
                  <h3 className="text-sm font-semibold text-zinc-100">
                    {example.title[language]}
                  </h3>
                  <div className="p-2.5 rounded-lg bg-[#09090B] border border-[#27272A] font-mono text-xs text-red-300 overflow-x-auto">
                    <code>{example.command}</code>
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    {example.explanation[language]}
                  </p>
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => handleRunInTerminal(example)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold text-white bg-red-600 hover:bg-red-500 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>
                      {language === 'en'
                        ? 'Run in Simulated Terminal'
                        : 'Terminal Mein Run Karo'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleCopyCommand(example.id, example.command)}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium text-zinc-300 hover:text-white bg-[#18181F] hover:bg-[#22222C] border border-[#27272A] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    title="Copy command"
                  >
                    {copiedId === example.id ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Right Column: Embedded Kali Lab Terminal */}
          <div className="lg:col-span-7 flex flex-col">
            <SimulatedTerminal
              toolCommand={tool.command}
              examples={tool.labExamples}
              activeRunRequest={activeRunRequest}
              language={language}
              onCommandExecuted={() => onMarkPracticed(tool.id)}
            />
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 4: COMMON BEGINNER MISTAKES & TROUBLESHOOTING
      ============================================================ */}
      <section id="sec-mistakes" className="scroll-mt-24 space-y-4">
        <h2 className="text-xl font-bold text-zinc-100">
          04.{' '}
          {language === 'en'
            ? 'Common Beginner Mistakes & Troubleshooting'
            : 'Bhai, Yeh Common Galtiyan Mat Karna!'}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {tool.commonMistakes.map((item, idx) => (
            <div
              key={idx}
              className="p-5 rounded-xl bg-[#121216] border border-[#27272A] space-y-3"
            >
              <div className="flex items-start gap-2.5">
                <AlertTriangle className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                <h3 className="text-sm font-semibold text-zinc-100 leading-snug">
                  {item.mistake[language]}
                </h3>
              </div>

              <div className="space-y-2 text-xs sm:text-sm">
                <p className="text-zinc-400 leading-relaxed">
                  <span className="font-semibold text-zinc-300">
                    {language === 'en' ? 'Why it happens: ' : 'Kyu hota hai: '}
                  </span>
                  {item.cause[language]}
                </p>
                <p className="text-zinc-200 leading-relaxed">
                  <span className="inline-flex items-center gap-1 font-semibold text-emerald-400">
                    <Wrench className="w-3.5 h-3.5 inline" />
                    {language === 'en' ? 'Fix: ' : 'Sahi Tarika: '}
                  </span>
                  {item.fix[language]}
                </p>
              </div>

              {(item.badCommand || item.goodCommand) && (
                <div className="pt-2 space-y-1.5 font-mono text-xs">
                  {item.badCommand && (
                    <div className="px-3 py-2 rounded-md bg-red-950/30 border border-red-900/40 text-red-300 overflow-x-auto">
                      <span className="text-red-500 mr-2 select-none">✗</span>
                      {item.badCommand}
                    </div>
                  )}
                  {item.goodCommand && (
                    <div className="px-3 py-2 rounded-md bg-emerald-950/30 border border-emerald-900/40 text-emerald-300 overflow-x-auto">
                      <span className="text-emerald-400 mr-2 select-none">✓</span>
                      {item.goodCommand}
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ============================================================
          SECTION 5: QUICK FLAG REFERENCE TABLE
      ============================================================ */}
      <section id="sec-table" className="scroll-mt-24 space-y-4">
        <h2 className="text-xl font-bold text-zinc-100">
          05.{' '}
          {language === 'en'
            ? 'Quick Flag Reference Table'
            : 'Quick Flag Reference Table'}
        </h2>

        <div className="rounded-xl border border-[#27272A] bg-[#121216] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#27272A] bg-[#16161C] text-xs font-semibold text-zinc-300">
                  <th className="py-3 px-4 whitespace-nowrap">Flag</th>
                  <th className="py-3 px-4 whitespace-nowrap">Option Name</th>
                  <th className="py-3 px-4">
                    {language === 'en' ? 'Purpose' : 'Kaam (Description)'}
                  </th>
                  <th className="py-3 px-4 whitespace-nowrap">Lab Usage</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#27272A]/80 text-xs sm:text-sm">
                {tool.flags.map((f) => (
                  <tr
                    key={f.flag}
                    className="hover:bg-[#181820] transition-colors"
                  >
                    <td className="py-3 px-4 font-mono font-semibold text-red-400 whitespace-nowrap align-top">
                      {f.flag}
                    </td>
                    <td className="py-3 px-4 font-medium text-zinc-200 whitespace-nowrap align-top">
                      {f.name}
                    </td>
                    <td className="py-3 px-4 text-zinc-300 leading-relaxed align-top">
                      {f.description[language]}
                    </td>
                    <td className="py-3 px-4 font-mono text-xs text-zinc-400 whitespace-nowrap align-top">
                      {f.example ?? `${tool.command} ${f.flag}`}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 6: YOUTUBE VIDEO LEARNING HUB
      ============================================================ */}
      <section id="sec-youtube" className="scroll-mt-24 space-y-4">
        <h2 className="text-xl font-bold text-zinc-100">
          06.{' '}
          {language === 'en'
            ? 'YouTube Video Learning Hub'
            : 'YouTube Video Learning Hub'}
        </h2>

        <div className="p-6 rounded-xl bg-[#121216] border border-[#27272A] space-y-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <h3 className="text-base font-semibold text-zinc-100">
                {language === 'en'
                  ? `Curated Video Searches for ${tool.displayName}`
                  : `${tool.displayName} Ke Liye Best Video Tutorials`}
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400">
                {language === 'en'
                  ? 'Direct YouTube search links that stay up to date and never break with dead video IDs.'
                  : 'Direct YouTube search buttons jo hamesha kaam karte hain aur latest beginner tutorials kholte hain.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={buildYouTubeUrl(tool.youtubeQueryTool, 'en')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-red-600 hover:bg-red-500 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                <Youtube className="w-4 h-4 shrink-0" />
                <span>Watch Beginner Tutorial (English)</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-80" />
              </a>

              <a
                href={buildYouTubeUrl(tool.youtubeQueryTool, 'hi')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#1A1A22] hover:bg-[#24242F] border border-[#32323D] text-zinc-100 text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                <Youtube className="w-4 h-4 text-red-400 shrink-0" />
                <span>Watch Tutorial in Hindi</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-70" />
              </a>
            </div>
          </div>

          <div className="pt-4 border-t border-[#27272A] space-y-2.5">
            <p className="text-xs font-medium text-zinc-400">
              {language === 'en'
                ? 'Recommended Study Topics (click to search videos):'
                : 'Bhai, Aage Padhne Ke Liye Recommended Topics:'}
            </p>
            <div className="flex flex-wrap items-center gap-2.5">
              {tool.studyTopics.map((topic) => (
                <a
                  key={topic}
                  href={buildTopicYouTubeUrl(topic)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#09090B] border border-[#27272A] hover:border-red-500/50 text-xs text-zinc-300 hover:text-white transition-colors"
                >
                  <Terminal className="w-3.5 h-3.5 text-red-400 shrink-0" />
                  <span>{topic}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          SEAMLESS PREVIOUS / NEXT PAGE NAVIGATION
      ============================================================ */}
      <nav
        aria-label="Study guide pagination"
        className="pt-8 border-t border-[#27272A] space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs text-zinc-400">
            <span className="font-medium text-zinc-200">
              {language === 'en' ? 'Continue Learning' : 'Aage Padho'}
            </span>
            <span className="mx-2 text-zinc-600">·</span>
            <span className="font-mono tabular-nums">
              Guide {guidePosition.current} of {guidePosition.total}
            </span>
          </div>

          {nextTool && !isPracticed && (
            <button
              type="button"
              onClick={() => {
                onMarkPracticed(tool.id);
                onNavigateTool(nextTool);
              }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-red-600 hover:bg-red-500 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
              <span>
                {language === 'en'
                  ? `Mark Practiced & Next (${nextTool.command})`
                  : `Practiced Mark Karo aur Next (${nextTool.command})`}
              </span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {prevTool ? (
            <button
              type="button"
              onClick={() => onNavigateTool(prevTool)}
              className="group p-4 rounded-xl bg-[#121216] border border-[#27272A] hover:border-zinc-500 transition-colors text-left flex items-center gap-3.5 cursor-pointer"
            >
              <div className="w-9 h-9 rounded-lg bg-[#1A1A22] border border-[#27272A] flex items-center justify-center text-zinc-400 group-hover:text-zinc-100 shrink-0 transition-colors">
                <ArrowLeft className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] text-zinc-500">
                  {language === 'en' ? 'Previous Page' : 'Pichhla Page'}
                  {prevTool.categoryId !== tool.categoryId
                    ? ` · ${getCategoryMeta(prevTool.categoryId).shortName}`
                    : ''}
                </p>
                <p className="mt-0.5 text-sm font-semibold text-zinc-200 group-hover:text-white truncate">
                  <span className="font-mono text-red-400 mr-2">
                    {prevTool.command}
                  </span>
                  {prevTool.displayName}
                </p>
              </div>
            </button>
          ) : (
            <button
              type="button"
              onClick={onBack}
              className="group p-4 rounded-xl bg-[#121216] border border-[#27272A] hover:border-zinc-500 transition-colors text-left flex items-center gap-3.5 cursor-pointer"
            >
              <div className="w-9 h-9 rounded-lg bg-[#1A1A22] border border-[#27272A] flex items-center justify-center text-zinc-400 group-hover:text-zinc-100 shrink-0 transition-colors">
                <ArrowLeft className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] text-zinc-500">
                  {language === 'en' ? 'Category Overview' : 'Category Page'}
                </p>
                <p className="mt-0.5 text-sm font-semibold text-zinc-200 group-hover:text-white truncate">
                  {category.name}
                </p>
              </div>
            </button>
          )}

          {nextTool ? (
            <button
              type="button"
              onClick={() => onNavigateTool(nextTool)}
              className="group p-4 rounded-xl bg-[#121216] border border-red-500/35 hover:border-red-500 transition-colors text-right flex items-center justify-end gap-3.5 cursor-pointer"
            >
              <div className="min-w-0">
                <p className="text-[11px] text-red-400 font-medium">
                  {language === 'en' ? 'Next Page' : 'Agla Page'}
                  {nextTool.categoryId !== tool.categoryId
                    ? ` · ${getCategoryMeta(nextTool.categoryId).shortName}`
                    : ''}
                </p>
                <p className="mt-0.5 text-sm font-semibold text-zinc-100 group-hover:text-white truncate">
                  <span className="font-mono text-red-400 mr-2">
                    {nextTool.command}
                  </span>
                  {nextTool.displayName}
                </p>
              </div>
              <div className="w-9 h-9 rounded-lg bg-red-600/15 border border-red-500/40 flex items-center justify-center text-red-400 group-hover:bg-red-600 group-hover:text-white shrink-0 transition-colors">
                <ArrowRight className="w-4 h-4" />
              </div>
            </button>
          ) : (
            <button
              type="button"
              onClick={onBack}
              className="group p-4 rounded-xl bg-[#121216] border border-emerald-700/50 hover:border-emerald-500 transition-colors text-right flex items-center justify-end gap-3.5 cursor-pointer"
            >
              <div className="min-w-0">
                <p className="text-[11px] text-emerald-400 font-medium">
                  {language === 'en'
                    ? 'End of Curriculum'
                    : 'Saare Guides Complete'}
                </p>
                <p className="mt-0.5 text-sm font-semibold text-zinc-100 truncate">
                  {language === 'en'
                    ? 'Back to Category Overview'
                    : 'Category Overview Par Jao'}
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
