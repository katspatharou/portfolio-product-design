'use client';
import { usePageTransition } from './TransitionContext';

interface Props {
  href: string;
  direction?: 'forward' | 'back';
  className?: string;
  children: React.ReactNode;
}

export function TransitionLink({ href, direction = 'forward', className, children }: Props) {
  const { triggerExit } = usePageTransition();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    triggerExit(href, direction);
  };

  return (
    <a href={href} onClick={handleClick} className={className}>
      {children}
    </a>
  );
}
