'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { TransitionContext, TransitionDirection } from './TransitionContext';

const HOME_BG = '#F5B700'; // yellow home
const PAGE_BG = '#F5EFE0'; // cream project pages

// Background color for a given path: yellow on home, cream on a project page.
// The project's own accent color lives on the identity card, not the page bg.
function bgForPath(path: string): string {
  return /^\/projects\//.test(path) ? PAGE_BG : HOME_BG;
}

type Phase = 'idle' | 'exit-forward' | 'exit-back' | 'enter-forward' | 'enter-back';

export default function TransitionShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  const [bgColor, setBgColor] = useState(() => bgForPath(pathname));
  const [phase, setPhase] = useState<Phase>('idle');

  const pendingDirection = useRef<TransitionDirection | null>(null);
  const prevPathname = useRef(pathname);

  // When the pathname changes, the new page has rendered — play the enter slide.
  useEffect(() => {
    if (pathname === prevPathname.current) return;
    prevPathname.current = pathname;

    // Ensure the background matches the destination (covers back/forward too).
    setBgColor(bgForPath(pathname));

    const dir = pendingDirection.current;
    if (!dir) return;

    setPhase(dir === 'forward' ? 'enter-forward' : 'enter-back');
    const t = setTimeout(() => {
      setPhase('idle');
      pendingDirection.current = null;
    }, 380);
    return () => clearTimeout(t);
  }, [pathname]);

  // Suppress horizontal scrollbars while the content layer is sliding.
  useEffect(() => {
    document.documentElement.style.overflowX = phase === 'idle' ? '' : 'hidden';
  }, [phase]);

  const triggerExit = useCallback(
    (href: string, direction: TransitionDirection) => {
      pendingDirection.current = direction;
      setPhase(direction === 'forward' ? 'exit-forward' : 'exit-back');

      // Background layer starts fading ~80ms after the content begins moving.
      const bgTimer = setTimeout(() => setBgColor(bgForPath(href)), 80);
      // Navigate once the content exit slide has (mostly) played out.
      const navTimer = setTimeout(() => router.push(href), 360);

      return () => {
        clearTimeout(bgTimer);
        clearTimeout(navTimer);
      };
    },
    [router],
  );

  return (
    <TransitionContext.Provider value={{ triggerExit }}>
      {/* Background layer — color only, fades in place, no movement. */}
      <div
        aria-hidden
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: -1,
          backgroundColor: bgColor,
          transition: 'background-color 450ms ease-in-out',
        }}
      />

      {/* Content layer — position only, slides on navigation. */}
      <div data-phase={phase}>{children}</div>
    </TransitionContext.Provider>
  );
}
