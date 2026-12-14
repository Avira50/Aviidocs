export type Language = 'en' | 'hinglish';

export interface LocalizedText {
  en: string;
  hinglish: string;
}

export interface SyntaxToken {
  token: string;
  role: LocalizedText;
}

export interface FlagItem {
  flag: string;
  name: string;
  description: LocalizedText;
  example?: string;
}

export interface LabExample {
  id: string;
  level: 'Basic Check' | 'Standard Lab Audit' | 'Detailed Output Mode';
  title: LocalizedText;
  command: string;
  explanation: LocalizedText;
  simulatedOutput: string;
}

export interface MistakeItem {
  mistake: LocalizedText;
  cause: LocalizedText;
  fix: LocalizedText;
  badCommand?: string;
  goodCommand?: string;
}

export interface CoreTool {
  id: string;
  command: string;
  displayName: string;
  categoryId: string;
  subCategory: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  summary: LocalizedText;
  overview: LocalizedText;
  analogy: LocalizedText;
  authorizedUse: LocalizedText;
  baseSyntax: string;
  syntaxBreakdown: SyntaxToken[];
  flags: FlagItem[];
  labExamples: [LabExample, LabExample, LabExample];
  commonMistakes: MistakeItem[];
  studyTopics: string[];
  youtubeQueryTool: string;
}

export interface DirectoryTool {
  id: string;
  command: string;
  displayName?: string;
  categoryId: string;
  subCategory: string;
  description: LocalizedText;
  youtubeQueryTool: string;
}

export type CategoryIconName =
  | 'Compass'
  | 'Radar'
  | 'ShieldAlert'
  | 'Wifi'
  | 'Cpu'
  | 'Globe'
  | 'HardDrive'
  | 'EyeOff'
  | 'KeyRound'
  | 'Activity'
  | 'Terminal'
  | 'Gauge'
  | 'SearchCheck'
  | 'BookOpen';

export interface CategoryMeta {
  id: string;
  number: number;
  name: string;
  shortName: string;
  iconName: CategoryIconName;
  description: LocalizedText;
  plannedCoreTools: string[];
  plannedDirectoryTools: string[];
  dataModuleFile: string;
}

export interface CategoryContent {
  categoryId: string;
  isPopulated: boolean;
  coreTools: CoreTool[];
  directoryTools: DirectoryTool[];
}

export type RoadmapTier = 'beginner' | 'intermediate' | 'pro';

export interface RoadmapDay {
  day: number;
  tier: RoadmapTier;
  phase:
    | 'Networking Fundamentals'
    | 'Discovery & Mapping'
    | 'Web Auditing'
    | 'Authentication Hygiene'
    | 'System Hardening'
    | 'Forensics & Reporting';
  title: LocalizedText;
  objective: LocalizedText;
  focusTools: string[];
  categoryId: string;
  labTask: LocalizedText;
}

export interface UserProgress {
  practicedToolIds: string[];
  bookmarkedToolIds: string[];
  completedRoadmapDays: number[];
}
