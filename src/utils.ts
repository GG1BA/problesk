import type { CSSProperties } from 'react';

/** Stagger index for `.reveal` entrance animations */
export const d = (step: number) => ({ '--d': step }) as CSSProperties;

/** Phone-like portrait screens: content is stacked in one column (mirrors the CSS container query) */
export const isNarrowScreen = () => window.innerWidth <= 600 || window.innerWidth / window.innerHeight <= 0.8;
