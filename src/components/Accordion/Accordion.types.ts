import type { ComponentProps, ReactNode } from 'react';

export type AccordionProps = ComponentProps<'details'> & {
  summary: ReactNode;
  accessory?: ReactNode;
};
