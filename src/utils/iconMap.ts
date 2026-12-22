import type { Component } from 'vue';
import {
  Terminal,
  Layers,
  ShieldCheck,
  BookOpen,
  FileText,
  Activity,
  Server,
  Database,
  Smartphone,
  Cloud,
  Lock,
  Code,
  Zap,
  Layout,
  Box,
  Globe,
  Users,
  GitPullRequest,
  Gamepad2,
  // Navigation & UI
  Home,
  Settings,
  Info,
  AlertTriangle,
  AlertCircle,
  CheckCircle,
  HelpCircle,
  Search,
  Menu,
  Bell,
  Filter,
  Grid,
  List,
  Link,
  ExternalLink,
  // Hardware & Network
  Cpu,
  HardDrive,
  Network,
  Wifi,
  Monitor,
  Mouse,
  Keyboard,
  // Data
  BarChart,
  PieChart,
  TrendingUp,
  // Files
  FileCode,
  FileJson,
  Folder,
  // Tools & Objects
  Command,
  Hash,
  Rocket,
  Lightbulb,
  Puzzle,
  Gift,
  Wrench,
  Hammer,
  Construction,
  Calendar,
  Clock,
  Timer,
  Download,
  Upload,
  // Social
  MessageSquare,
  Mail,
  MapPin,
  Star,
  Heart,
  ThumbsUp,
  User,
  UserPlus,
} from 'lucide-vue-next';

export const IconMap: Record<string, Component> = {
  // Original
  Terminal: Terminal,
  Layers: Layers,
  ShieldCheck: ShieldCheck,
  BookOpen: BookOpen,
  Activity: Activity,
  Server: Server,
  Database: Database,
  Smartphone: Smartphone,
  Cloud: Cloud,
  Lock: Lock,
  Code: Code,
  Zap: Zap,
  Layout: Layout,
  Box: Box,
  Globe: Globe,
  Users: Users,
  GitPullRequest: GitPullRequest,
  Gamepad2: Gamepad2,

  // Expanded Collection
  Home: Home,
  Settings: Settings,
  Info: Info,
  AlertTriangle: AlertTriangle,
  AlertCircle: AlertCircle,
  CheckCircle: CheckCircle,
  HelpCircle: HelpCircle,
  Search: Search,
  Menu: Menu,
  Bell: Bell,
  Filter: Filter,
  Grid: Grid,
  List: List,
  Link: Link,
  ExternalLink: ExternalLink,
  Cpu: Cpu,
  HardDrive: HardDrive,
  Network: Network,
  Wifi: Wifi,
  Monitor: Monitor,
  Mouse: Mouse,
  Keyboard: Keyboard,
  BarChart: BarChart,
  PieChart: PieChart,
  TrendingUp: TrendingUp,
  FileCode: FileCode,
  FileJson: FileJson,
  Folder: Folder,
  Command: Command,
  Hash: Hash,
  Rocket: Rocket,
  Lightbulb: Lightbulb,
  Puzzle: Puzzle,
  Gift: Gift,
  Wrench: Wrench,
  Hammer: Hammer,
  Construction: Construction,
  Calendar: Calendar,
  Clock: Clock,
  Timer: Timer,
  Download: Download,
  Upload: Upload,
  MessageSquare: MessageSquare,
  Mail: Mail,
  MapPin: MapPin,
  Star: Star,
  Heart: Heart,
  ThumbsUp: ThumbsUp,
  User: User,
  UserPlus: UserPlus,

  // Default
  FileText: FileText,
};

// Sort icon names for easier browsing in the picker
export const iconNames = Object.keys(IconMap)
  .filter((k) => k !== 'FileText')
  .sort();

export const colorNames = [
  'slate',
  'blue',
  'purple',
  'emerald',
  'amber',
  'rose',
  'indigo',
  'cyan',
  'teal',
];

/** Lucide icon for a frontmatter icon name, defaulting to FileText. */
export const getIconComponent = (iconName?: string): Component => {
  if (!iconName) return FileText;
  return IconMap[iconName] || FileText;
};

/** Text and background classes for a frontmatter color name. */
export const getColorClass = (colorName?: string) => {
  switch (colorName) {
    case 'blue':
      return 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20';
    case 'purple':
      return 'text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-900/20';
    case 'emerald':
      return 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/20';
    case 'amber':
      return 'text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/20';
    case 'rose':
      return 'text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-900/20';
    case 'indigo':
      return 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/20';
    case 'cyan':
      return 'text-cyan-600 dark:text-cyan-400 bg-cyan-50 dark:bg-cyan-900/20';
    case 'teal':
      return 'text-teal-600 dark:text-teal-400 bg-teal-50 dark:bg-teal-900/20';
    default:
      return 'text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-800';
  }
};
