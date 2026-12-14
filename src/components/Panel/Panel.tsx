import { cn } from '@/utils/cn';

import type { PanelProps, PanelTitleProps } from './Panel.types';

import styles from './Panel.module.css';

export function Panel({ children, className }: PanelProps) {
  return <section className={cn(styles.panel, className)}>{children}</section>;
}

export function PanelTitle({ children }: PanelTitleProps) {
  return <div className={styles.panelTitle}>{children}</div>;
}
