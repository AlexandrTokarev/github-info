import { ChevronRightIcon } from 'lucide-react';

import { cn } from '@/utils/cn';

import type { AccordionProps } from './Accordion.types';

import styles from './Accordion.module.css';

export function Accordion({ summary, accessory, children, className, ...props }: AccordionProps) {
  return (
    <details className={cn(styles.root, className)} {...props}>
      <summary className={styles.trigger}>
        <span>
          <ChevronRightIcon className={styles.icon} size="1em" aria-hidden="true" />
          {summary}
        </span>
        {accessory}
      </summary>
      {children}
    </details>
  );
}
