import type { ComponentProps } from 'react';

export type TextVariant = 'muted' | 'empty';

type TextElementProps = ({ as?: 'p' } & ComponentProps<'p'>) | ({ as: 'span' } & ComponentProps<'span'>);

export type TextProps = TextElementProps & {
  variant?: TextVariant;
};
