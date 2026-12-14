import type { ComponentProps } from 'react';

export type HeadingLevel = 1 | 2;

export type HeadingProps = ComponentProps<'h1'> & { level: HeadingLevel };
