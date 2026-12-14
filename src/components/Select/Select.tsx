import { cn } from '@/utils/cn';

import type { SelectProps } from './Select.types';

import styles from './Select.module.css';

export function Select({ className, ...props }: SelectProps) {
  return <select className={cn(styles.field, className)} {...props} />;
}
