import type { ComponentProps } from 'react';

export type InputVariant = 'field' | 'embedded';

export type InputProps = ComponentProps<'input'> & {
  variant?: InputVariant;
};
