import type { LucideIcon } from 'lucide-react';

export type PageName = 'overview' | 'repos' | 'recent';

export type PageInfo = {
  key: PageName;
  label: string;
  description: string;
  icon: LucideIcon;
};
