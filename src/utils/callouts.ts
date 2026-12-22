import type { Component } from 'vue';
import { AlertCircle, AlertTriangle, Info, Lightbulb, Sparkles } from 'lucide-vue-next';

export type CalloutColor = 'blue' | 'emerald' | 'purple' | 'amber' | 'rose';

export interface CalloutConfig {
  icon: Component;
  color: CalloutColor;
  title: string;
}

const CALLOUTS: Record<string, CalloutConfig> = {
  NOTE: { icon: Info, color: 'blue', title: 'Note' },
  TIP: { icon: Lightbulb, color: 'emerald', title: 'Tip' },
  IMPORTANT: { icon: Sparkles, color: 'purple', title: 'Important' },
  WARNING: { icon: AlertTriangle, color: 'amber', title: 'Warning' },
  CAUTION: { icon: AlertCircle, color: 'rose', title: 'Caution' },
};

/** Icon, colour and title for a GitHub-style callout type. */
export const getCallout = (type: string): CalloutConfig => CALLOUTS[type] || CALLOUTS.NOTE;
