'use client';
import { useRouter } from 'next/navigation';

interface Props {
  href: string;
  direction?: 'forward' | 'back';
  className?: string;
  children: React.ReactNode;
}

export function TransitionLink({ href, direction = 'forward', className, children }: Props) {
  const router = useRouter();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (!('startViewTransition' in document)) {
      router.push(href);
      return;
    }
    document.documentElement.dataset.transition = direction;
    (document as Document & { startViewTransition: (cb: () => void) => { finished: Promise<void> } })
      .startViewTransition(() => { router.push(href); })
      .finished.finally(() => { delete document.documentElement.dataset.transition; });
  };

  return (
    <a href={href} onClick={handleClick} className={className}>
      {children}
    </a>
  );
}
