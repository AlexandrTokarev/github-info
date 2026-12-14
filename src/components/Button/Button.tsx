import { cn } from '@/utils/cn';

import type { ButtonLinkProps, ButtonProps } from './Button.types';

import styles from './Button.module.css';

export function Button({ type = 'button', variant = 'primary', className, ...props }: ButtonProps) {
  return <button type={type} className={cn(styles[variant], className)} {...props} />;
}

export function ButtonLink({ className, ...props }: ButtonLinkProps) {
  return <a className={cn(styles.secondary, className)} {...props} />;
}
