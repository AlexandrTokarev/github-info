import { cn } from '@/utils/cn';

import type { TextProps } from './Text.types';

import styles from './Text.module.css';

export function Text({ className, variant, ...props }: TextProps) {
  const classes = cn(styles.text, variant && styles[variant], className);
  if (props.as === 'span') {
    const { as: Tag, ...rest } = props;
    return <Tag className={classes} {...rest} />;
  }
  const { as: Tag = 'p', ...rest } = props;
  return <Tag className={classes} {...rest} />;
}
