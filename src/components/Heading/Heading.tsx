import { cn } from '@/utils/cn';

import type { HeadingProps } from './Heading.types';

import styles from './Heading.module.css';

export function Heading({ level, className, ...props }: HeadingProps) {
  const Tag = level === 1 ? 'h1' : 'h2';
  return <Tag className={cn(styles[Tag], className)} {...props} />;
}
