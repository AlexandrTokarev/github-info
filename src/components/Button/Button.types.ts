import type { ComponentProps } from 'react';

export type ButtonVariant = 'primary' | 'secondary';

export type ButtonProps = ComponentProps<'button'> & {
  variant?: ButtonVariant;
};

export type ButtonLinkProps = ComponentProps<'a'>;
