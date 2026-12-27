'use client';
import { useEffect, useState } from 'react';
import { IconArrowLeft } from './icons';
import { TransitionLink } from './TransitionLink';

// Shows a slim sticky nav once the identity card has scrolled out of view.
export default function ProjectStickyNav({ title }: { title: string }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const card = document.querySelector('.project-cover');
    if (!card) return;

    const observer = new IntersectionObserver(
      ([entry]) => setVisible(!entry.isIntersecting),
      // Trigger once the card has scrolled up past the nav's height.
      { rootMargin: '-56px 0px 0px 0px' },
    );
    observer.observe(card);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="project-nav" data-visible={visible} aria-hidden={!visible}>
      <TransitionLink href="/" direction="back" className="project-nav-back">
        <IconArrowLeft size={16} stroke={2} aria-hidden />
        Back
      </TransitionLink>
      <span className="project-nav-title">{title}</span>
    </div>
  );
}
