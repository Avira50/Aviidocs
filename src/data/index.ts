import { CategoryContent, CoreTool, DirectoryTool } from '../types/kali';
import { CATEGORIES } from './categories';
import { cat0LinuxData } from './cat0_linux';
import { cat1ReconData } from './cat1_recon';
import { cat2VulnData } from './cat2_vuln';
import { cat3WirelessData, cat4ReversingData } from './cat3_4_wireless_reversing';
import { cat5WebAuditData, cat6HardeningData } from './cat5_6_web_audit';
import { cat7PrivacyData, cat8AuthData } from './cat7_8_hardening_auth';
import { cat9NetworkData, cat10RemoteData } from './cat9_10_network_protocols';
import {
  cat11StressData,
  cat12ForensicsData,
  cat13LabsData,
} from './cat11_12_13_stress_forensics_labs';

export const CATEGORY_CONTENT_MAP: Record<string, CategoryContent> = {
  'cat0-linux': cat0LinuxData,
  'cat1-recon': cat1ReconData,
  'cat2-vuln': cat2VulnData,
  'cat3-wireless': cat3WirelessData,
  'cat4-reversing': cat4ReversingData,
  'cat5-web-audit': cat5WebAuditData,
  'cat6-hardening': cat6HardeningData,
  'cat7-privacy': cat7PrivacyData,
  'cat8-auth': cat8AuthData,
  'cat9-network': cat9NetworkData,
  'cat10-remote': cat10RemoteData,
  'cat11-stress': cat11StressData,
  'cat12-forensics': cat12ForensicsData,
  'cat13-labs': cat13LabsData,
};

export const ALL_POPULATED_CORE_TOOLS: CoreTool[] = Object.values(
  CATEGORY_CONTENT_MAP
).flatMap((cat) => cat.coreTools);

export const ALL_POPULATED_DIRECTORY_TOOLS: DirectoryTool[] = Object.values(
  CATEGORY_CONTENT_MAP
).flatMap((cat) => cat.directoryTools);

export const POPULATED_CATEGORY_COUNT = Object.values(
  CATEGORY_CONTENT_MAP
).filter((cat) => cat.isPopulated).length;

export function getCategoryMeta(categoryId: string) {
  return CATEGORIES.find((c) => c.id === categoryId) ?? CATEGORIES[0];
}

export function getCategoryContent(categoryId: string): CategoryContent {
  return (
    CATEGORY_CONTENT_MAP[categoryId] ?? {
      categoryId,
      isPopulated: false,
      coreTools: [],
      directoryTools: [],
    }
  );
}

export function findCoreToolById(toolId: string): CoreTool | undefined {
  return ALL_POPULATED_CORE_TOOLS.find(
    (t) => t.id === toolId || t.command.toLowerCase() === toolId.toLowerCase()
  );
}

export function getAdjacentCoreTools(toolId: string): {
  prevTool: CoreTool | null;
  nextTool: CoreTool | null;
  currentIndex: number;
  totalTools: number;
} {
  const index = ALL_POPULATED_CORE_TOOLS.findIndex((t) => t.id === toolId);
  if (index === -1) {
    return {
      prevTool: null,
      nextTool: null,
      currentIndex: -1,
      totalTools: ALL_POPULATED_CORE_TOOLS.length,
    };
  }
  return {
    prevTool: index > 0 ? ALL_POPULATED_CORE_TOOLS[index - 1] : null,
    nextTool:
      index < ALL_POPULATED_CORE_TOOLS.length - 1
        ? ALL_POPULATED_CORE_TOOLS[index + 1]
        : null,
    currentIndex: index,
    totalTools: ALL_POPULATED_CORE_TOOLS.length,
  };
}

export function getAdjacentCategories(categoryId: string) {
  const index = CATEGORIES.findIndex((c) => c.id === categoryId);
  return {
    prevCategory: index > 0 ? CATEGORIES[index - 1] : null,
    nextCategory:
      index >= 0 && index < CATEGORIES.length - 1 ? CATEGORIES[index + 1] : null,
  };
}

export function buildYouTubeUrl(toolQuery: string, lang: 'en' | 'hi'): string {
  const clean = encodeURIComponent(toolQuery.replace(/\+/g, ' ')).replace(/%20/g, '+');
  if (lang === 'hi') {
    return `https://www.youtube.com/results?search_query=kali+linux+${clean}+tutorial+in+hindi`;
  }
  return `https://www.youtube.com/results?search_query=kali+linux+${clean}+tutorial+for+beginners`;
}

export function buildTopicYouTubeUrl(topic: string): string {
  const clean = encodeURIComponent(topic).replace(/%20/g, '+');
  return `https://www.youtube.com/results?search_query=cybersecurity+${clean}+tutorial`;
}

export interface GlobalSearchResult {
  kind: 'core' | 'directory' | 'planned';
  id: string;
  command: string;
  displayName: string;
  categoryId: string;
  categoryName: string;
  subCategory: string;
  matchedIn: string;
  snippet: string;
}

export function searchAllTools(
  rawQuery: string,
  lang: 'en' | 'hinglish'
): GlobalSearchResult[] {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return [];

  const results: GlobalSearchResult[] = [];

  for (const cat of CATEGORIES) {
    const content = CATEGORY_CONTENT_MAP[cat.id];
    if (content && content.isPopulated) {
      for (const tool of content.coreTools) {
        const flagMatch = tool.flags.find(
          (f) =>
            f.flag.toLowerCase().includes(q) ||
            f.name.toLowerCase().includes(q) ||
            f.description.en.toLowerCase().includes(q) ||
            f.description.hinglish.toLowerCase().includes(q)
        );
        const nameMatch =
          tool.command.toLowerCase().includes(q) ||
          tool.displayName.toLowerCase().includes(q);
        const textMatch =
          tool.summary.en.toLowerCase().includes(q) ||
          tool.summary.hinglish.toLowerCase().includes(q) ||
          tool.subCategory.toLowerCase().includes(q) ||
          cat.name.toLowerCase().includes(q);

        if (nameMatch || flagMatch || textMatch) {
          results.push({
            kind: 'core',
            id: tool.id,
            command: tool.command,
            displayName: tool.displayName,
            categoryId: cat.id,
            categoryName: cat.shortName,
            subCategory: tool.subCategory,
            matchedIn: flagMatch
              ? `Flag ${flagMatch.flag}`
              : nameMatch
              ? 'Core Guide'
              : 'Description',
            snippet: flagMatch
              ? `${flagMatch.flag} — ${flagMatch.description[lang]}`
              : tool.summary[lang],
          });
        }
      }

      for (const dirTool of content.directoryTools) {
        const matches =
          dirTool.command.toLowerCase().includes(q) ||
          (dirTool.displayName?.toLowerCase().includes(q) ?? false) ||
          dirTool.subCategory.toLowerCase().includes(q) ||
          dirTool.description.en.toLowerCase().includes(q) ||
          dirTool.description.hinglish.toLowerCase().includes(q) ||
          cat.name.toLowerCase().includes(q);

        if (matches) {
          results.push({
            kind: 'directory',
            id: dirTool.id,
            command: dirTool.command,
            displayName: dirTool.displayName ?? dirTool.command,
            categoryId: cat.id,
            categoryName: cat.shortName,
            subCategory: dirTool.subCategory,
            matchedIn: 'Category Directory',
            snippet: dirTool.description[lang],
          });
        }
      }
    } else {
      // Allow searching upcoming category tool names so students see where they live
      const allPlanned = [
        ...cat.plannedCoreTools.map((t) => ({ name: t, tier: 'Core Guide (Next Batch)' })),
        ...cat.plannedDirectoryTools.map((t) => ({ name: t, tier: 'Directory (Next Batch)' })),
      ];
      for (const item of allPlanned) {
        if (
          item.name.toLowerCase().includes(q) ||
          cat.name.toLowerCase().includes(q)
        ) {
          results.push({
            kind: 'planned',
            id: `${cat.id}-${item.name}`,
            command: item.name,
            displayName: item.name,
            categoryId: cat.id,
            categoryName: cat.shortName,
            subCategory: item.tier,
            matchedIn: cat.dataModuleFile,
            snippet: cat.description[lang],
          });
        }
      }
    }
  }

  return results.slice(0, 24);
}
