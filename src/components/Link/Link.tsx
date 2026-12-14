import { cn } from '@/utils/cn';

import type { LinkProps } from './Link.types';

import styles from './Link.module.css';

export function Link({ className, ...props }: LinkProps) {
  return <a className={cn(styles.link, className)} {...props} />;
}
