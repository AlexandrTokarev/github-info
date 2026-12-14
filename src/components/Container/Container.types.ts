import type { ComponentProps } from 'react';

export type ContainerProps = ({ as?: 'div' } & ComponentProps<'div'>) | ({ as: 'section' } & ComponentProps<'section'>);
