import { cn } from '@/utils/cn';

import type { ContainerProps } from './Container.types';

import styles from './Container.module.css';

export function Container({ className, ...props }: ContainerProps) {
  const classes = cn(styles.shell, className);
  if (props.as === 'section') {
    const { as: Tag, ...rest } = props;
    return <Tag className={classes} {...rest} />;
  }
  const { as: Tag = 'div', ...rest } = props;
  return <Tag className={classes} {...rest} />;
}
