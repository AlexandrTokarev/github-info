import type { ComponentProps } from 'react';

import type { LinkProps } from '@/components/Link';

export type ButtonVariant = 'primary' | 'secondary' | 'text';

type ButtonStyleProps = {
  variant?: ButtonVariant;
};

export type ButtonProps = ComponentProps<'button'> & ButtonStyleProps;
export type ButtonLinkProps = LinkProps & ButtonStyleProps;
