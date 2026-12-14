import { Link } from '@/components/Link';
import { cn } from '@/utils/cn';

import type { ButtonLinkProps } from './Button.types';

import styles from './Button.module.css';

export function ButtonLink({ variant = 'primary', className, ...props }: ButtonLinkProps) {
  return <Link className={cn(styles[variant], className)} {...props} />;
}
