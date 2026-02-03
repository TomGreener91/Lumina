
import React from 'react';
import { 
  Terminal, Layers, ShieldCheck, BookOpen, 
  FileText, Activity, Server, Database, 
  Smartphone, Cloud, Lock, Code,
  Zap, Layout, Box, Globe, Users, GitPullRequest,
  // Navigation & UI
  Home, Settings, Info, AlertTriangle, AlertCircle, CheckCircle, HelpCircle,
  Search, Menu, Bell, Filter, Grid, List, Link, ExternalLink,
  // Hardware & Network
  Cpu, HardDrive, Network, Wifi, Monitor, Mouse, Keyboard,
  // Data
  BarChart, PieChart, TrendingUp,
  // Files
  FileCode, FileJson, Folder,
  // Tools & Objects
  Command, Hash, Rocket, Lightbulb, Puzzle, Gift,
  Wrench, Hammer, Construction,
  Calendar, Clock, Timer,
  Download, Upload,
  // Social
  MessageSquare, Mail, MapPin, Star, Heart, ThumbsUp,
  User, UserPlus
} from 'lucide-react';

export const IconMap: Record<string, React.ElementType> = {
  // Original
  'Terminal': Terminal,
  'Layers': Layers,
  'ShieldCheck': ShieldCheck,
  'BookOpen': BookOpen,
  'Activity': Activity,
  'Server': Server,
  'Database': Database,
  'Smartphone': Smartphone,
  'Cloud': Cloud,
  'Lock': Lock,
  'Code': Code,
  'Zap': Zap,
  'Layout': Layout,
  'Box': Box,
  'Globe': Globe,
  'Users': Users,
  'GitPullRequest': GitPullRequest,

  // Expanded Collection
  'Home': Home,
  'Settings': Settings,
  'Info': Info,
  'AlertTriangle': AlertTriangle,
  'AlertCircle': AlertCircle,
  'CheckCircle': CheckCircle,
  'HelpCircle': HelpCircle,
  'Search': Search,
  'Menu': Menu,
  'Bell': Bell,
  'Filter': Filter,
  'Grid': Grid,
  'List': List,
  'Link': Link,
  'ExternalLink': ExternalLink,
  'Cpu': Cpu,
  'HardDrive': HardDrive,
  'Network': Network,
  'Wifi': Wifi,
  'Monitor': Monitor,
  'Mouse': Mouse,
  'Keyboard': Keyboard,
  'BarChart': BarChart,
  'PieChart': PieChart,
  'TrendingUp': TrendingUp,
  'FileCode': FileCode,
  'FileJson': FileJson,
  'Folder': Folder,
  'Command': Command,
  'Hash': Hash,
  'Rocket': Rocket,
  'Lightbulb': Lightbulb,
  'Puzzle': Puzzle,
  'Gift': Gift,
  'Wrench': Wrench,
  'Hammer': Hammer,
  'Construction': Construction,
  'Calendar': Calendar,
  'Clock': Clock,
  'Timer': Timer,
  'Download': Download,
  'Upload': Upload,
  'MessageSquare': MessageSquare,
  'Mail': Mail,
  'MapPin': MapPin,
  'Star': Star,
  'Heart': Heart,
  'ThumbsUp': ThumbsUp,
  'User': User,
  'UserPlus': UserPlus,

  // Default
  'FileText': FileText
};

// Sort icon names for easier browsing in the picker
export const iconNames = Object.keys(IconMap).filter(k => k !== 'FileText').sort();

export const colorNames = ['slate', 'blue', 'purple', 'emerald', 'amber', 'rose', 'indigo', 'cyan', 'teal'];

export const getIconComponent = (iconName?: string) => {
  if (!iconName) return FileText;
  return IconMap[iconName] || FileText;
};

export const getColorClass = (colorName?: string) => {
  switch (colorName) {
    case 'blue': return 'text-blue-600 bg-blue-50';
    case 'purple': return 'text-purple-600 bg-purple-50';
    case 'emerald': return 'text-emerald-600 bg-emerald-50';
    case 'amber': return 'text-amber-600 bg-amber-50';
    case 'rose': return 'text-rose-600 bg-rose-50';
    case 'indigo': return 'text-indigo-600 bg-indigo-50';
    case 'cyan': return 'text-cyan-600 bg-cyan-50';
    case 'teal': return 'text-teal-600 bg-teal-50';
    default: return 'text-slate-600 bg-slate-50';
  }
};
