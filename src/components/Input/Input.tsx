import { cn } from '@/utils/cn';

import type { InputProps } from './Input.types';

import styles from './Input.module.css';

export function Input({ variant = 'field', className, ...props }: InputProps) {
  return <input className={cn(styles[variant], className)} {...props} />;
}
