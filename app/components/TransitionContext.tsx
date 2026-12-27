'use client';
import { createContext, useContext } from 'react';

export type TransitionDirection = 'forward' | 'back';

export type TransitionContextValue = {
  triggerExit: (href: string, direction: TransitionDirection) => void;
};

export const TransitionContext = createContext<TransitionContextValue>({
  triggerExit: () => {},
});

export function usePageTransition() {
  return useContext(TransitionContext);
}
