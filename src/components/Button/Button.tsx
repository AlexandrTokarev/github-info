import { cn } from '@/utils/cn';

import type { ButtonProps } from './Button.types';

import styles from './Button.module.css';

export function Button({ type = 'button', variant = 'primary', className, ...props }: ButtonProps) {
  return <button type={type} className={cn(styles.button, styles[variant], className)} {...props} />;
}
