import {
  Activity,
  BookOpen,
  Compass,
  Cpu,
  EyeOff,
  Gauge,
  Globe,
  HardDrive,
  KeyRound,
  Radar,
  SearchCheck,
  ShieldAlert,
  Terminal,
  Wifi,
} from 'lucide-react';
import { CategoryIconName } from '../types/kali';

interface CategoryIconProps {
  name: CategoryIconName;
  className?: string;
}

export function CategoryIcon({ name, className = 'w-4 h-4' }: CategoryIconProps) {
  switch (name) {
    case 'Compass':
      return <Compass className={className} />;
    case 'Radar':
      return <Radar className={className} />;
    case 'ShieldAlert':
      return <ShieldAlert className={className} />;
    case 'Wifi':
      return <Wifi className={className} />;
    case 'Cpu':
      return <Cpu className={className} />;
    case 'Globe':
      return <Globe className={className} />;
    case 'HardDrive':
      return <HardDrive className={className} />;
    case 'EyeOff':
      return <EyeOff className={className} />;
    case 'KeyRound':
      return <KeyRound className={className} />;
    case 'Activity':
      return <Activity className={className} />;
    case 'Terminal':
      return <Terminal className={className} />;
    case 'Gauge':
      return <Gauge className={className} />;
    case 'SearchCheck':
      return <SearchCheck className={className} />;
    case 'BookOpen':
      return <BookOpen className={className} />;
    default:
      return <Terminal className={className} />;
  }
}
