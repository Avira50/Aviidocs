import { useState } from 'react';
import {
  Calendar,
  ChevronDown,
  Compass,
  Eye,
  EyeOff,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  CATEGORIES,
  TOTAL_ALL_TOOLS,
  TOTAL_CORE_TOOLS,
} from '../data/categories';
import { Language } from '../types/kali';

interface WelcomeBannerProps {
  language: Language;
  hidden: boolean;
  onHide: () => void;
  onShow: () => void;
  onStartLinuxBasics: () => void;
  onOpenRoadmap: () => void;
}

export function WelcomeBanner({
  language,
  hidden,
  onHide,
  onShow,
  onStartLinuxBasics,
  onOpenRoadmap,
}: WelcomeBannerProps) {
  const [charterOpen, setCharterOpen] = useState(false);

  if (hidden) {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-5">
        <div className="flex items-center justify-between gap-3 px-4 py-2.5 rounded-lg bg-[#121216] border border-[#27272A]">
          <div className="flex items-center gap-2 text-xs text-zinc-400 min-w-0">
            <Sparkles className="w-3.5 h-3.5 text-red-400 shrink-0" />
            <span className="truncate">
              {language === 'en'
                ? 'Welcome guide is hidden. Bring it back anytime for quick-start actions.'
                : 'Bhai, Welcome banner abhi hidden hai — jab mann kare wapas khol lo.'}
            </span>
          </div>
          <button
            type="button"
            onClick={onShow}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-400 hover:text-red-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>{language === 'en' ? 'Show Welcome' : 'Welcome Dikhao'}</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
      <section
        aria-label="Welcome to AviiDocs"
        className="relative overflow-hidden rounded-xl border border-red-500/30 bg-gradient-to-br from-[#1B0E12] via-[#121216] to-[#111115] p-6 sm:p-7 space-y-5"
      >
        {/* Subtle Crimson Ambient Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-red-600/12 blur-3xl"
        />

        {/* Top Meta & Hide Action */}
        <div className="relative flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
            <span className="font-semibold text-red-400">
              {language === 'en' ? 'Start Here' : 'Yahan Se Shuru Karo'}
            </span>
            <span aria-hidden="true" className="text-zinc-600">
              ·
            </span>
            <span className="font-mono tabular-nums text-zinc-300">
              {CATEGORIES.length} Domains
            </span>
            <span aria-hidden="true" className="text-zinc-600">
              ·
            </span>
            <span className="font-mono tabular-nums text-zinc-300">
              {TOTAL_CORE_TOOLS} Core Guides
            </span>
            <span aria-hidden="true" className="text-zinc-600">
              ·
            </span>
            <span className="font-mono tabular-nums text-zinc-400">
              {TOTAL_ALL_TOOLS} Tools Indexed
            </span>
          </div>

          <button
            type="button"
            onClick={onHide}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium text-zinc-400 hover:text-zinc-100 hover:bg-[#1D1D25] border border-transparent hover:border-[#27272A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <EyeOff className="w-3.5 h-3.5" />
            <span>{language === 'en' ? 'Hide Welcome' : 'Hide Karo'}</span>
          </button>
        </div>

        {/* Headline & Subtitle */}
        <div className="relative space-y-2.5 max-w-3xl">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-50">
            {language === 'en'
              ? 'Welcome to AviiDocs'
              : 'AviiDocs mein Swagat Hai'}
          </h2>
          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
            {language === 'en'
              ? 'Master essential CLI utilities from Category 0 (Linux Basics) across 13 Kali domains with plain-language analogies, simulated lab terminals, flag breakdowns, and a 3-level 30-Day Study Roadmap.'
              : 'Category 0 (Linux Basics) se lekar poore 13 Kali domains ke essential CLI tools ko aasaan Hinglish explanations, simulated terminals, flag breakdowns aur 3-level 30-Day Roadmap ke saath master karo.'}
          </p>
        </div>

        {/* 3 Quick-Action Buttons */}
        <div className="relative flex flex-wrap items-center gap-3 pt-1">
          <button
            type="button"
            onClick={onStartLinuxBasics}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-red-600 hover:bg-red-500 text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
          >
            <Compass className="w-4 h-4 shrink-0" />
            <span>
              {language === 'en'
                ? "Absolute Beginner? Start from Linux Basics"
                : 'Absolute Beginner Ho? Linux Basics Se Shuru Karo'}
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenRoadmap}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#1A1A22] hover:bg-[#23232E] border border-[#2F2F3B] text-zinc-100 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
          >
            <Calendar className="w-4 h-4 text-red-400 shrink-0" />
            <span>
              {language === 'en'
                ? 'Open 30-Day Roadmap'
                : '30-Day Roadmap Kholo'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setCharterOpen((prev) => !prev)}
            aria-expanded={charterOpen}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
              charterOpen
                ? 'bg-emerald-500/15 border-emerald-500/45 text-emerald-300'
                : 'bg-[#121216] hover:bg-[#1B1B22] border-[#27272A] text-zinc-200'
            }`}
          >
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>
              {language === 'en'
                ? 'Lab Safety & Ethics Charter'
                : 'Lab Safety Charter (Ispe Dhyan Dena)'}
            </span>
            <ChevronDown
              className={`w-3.5 h-3.5 transition-transform duration-200 ${
                charterOpen ? 'rotate-180' : ''
              }`}
            />
          </button>
        </div>

        {/* Expandable Inline Lab Safety & Ethics Charter */}
        {charterOpen && (
          <div className="relative pt-4 border-t border-red-500/20 space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>
                {language === 'en'
                  ? 'Authorized Practice Only — Student Lab Charter'
                  : 'Bhai, Ispe Dhyan Dena — Safe Lab Rules'}
              </span>
            </div>

            <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed max-w-4xl">
              {language === 'en'
                ? 'Every CLI walkthrough, flag example, and simulated scan on AviiDocs is built strictly for authorized defensive education. Practice only inside your own isolated local labs—such as DVWA, OWASP Juice Shop, VirtualBox/VMware host-only VMs, and RFC-5737 documentation ranges (192.0.2.0/24, lab.local). Never probe public IP addresses or third-party networks without explicit written permission.'
                : 'Bhai, ispe dhyan dena: AviiDocs ke saare CLI guides aur simulated scans sirf learning aur defensive practice ke liye hain. Apni practice hamesha isolated local labs mein hi karo—jaise DVWA, OWASP Juice Shop, khud ke VirtualBox/VMware VMs, aur RFC-5737 safe range (192.0.2.0/24, lab.local). Bina written permission kisi bhi live ya bahar ke server par kabhi scan mat chalana—smart aur ethical learner bano!'}
            </p>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] font-mono text-zinc-400">
              <span className="text-emerald-400">DVWA (Local)</span>
              <span className="text-zinc-600">·</span>
              <span className="text-emerald-400">OWASP Juice Shop</span>
              <span className="text-zinc-600">·</span>
              <span className="text-emerald-400">192.0.2.0/24 (RFC-5737)</span>
              <span className="text-zinc-600">·</span>
              <span className="text-emerald-400">lab.local</span>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
