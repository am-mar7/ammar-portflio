import { useEffect, useRef } from 'react';
import gsap from 'gsap';

const BOOT_SESSION_KEY = 'ammar_os_booted';

export function useBootSequence(onComplete: () => void) {
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined' && sessionStorage.getItem(BOOT_SESSION_KEY) === '1') {
      gsap.set('#boot-screen', { opacity: 0, display: 'none' });
      onComplete();
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        if (typeof window !== 'undefined') {
          sessionStorage.setItem(BOOT_SESSION_KEY, '1');
        }
        onComplete();
      },
    });
    timelineRef.current = tl;

    tl.fromTo('#boot-logo', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.25, ease: 'power2.out' })
      .fromTo(
        '#boot-progress-fill',
        { scaleX: 0 },
        { scaleX: 1, duration: 0.45, ease: 'power2.inOut', transformOrigin: 'left' },
        '-=0.1'
      )
      .to('#boot-screen', { opacity: 0, duration: 0.25, ease: 'power2.in' }, '+=0.05')
      .fromTo(
        '.desktop-icon',
        { opacity: 0, y: 10, scale: 0.94 },
        { opacity: 1, y: 0, scale: 1, duration: 0.25, stagger: 0.035, ease: 'back.out(1.2)' },
        '-=0.1'
      )
      .fromTo('#taskbar', { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.25, ease: 'power3.out' }, '<');

    return () => {
      tl.kill();
    };
  }, [onComplete]);

  const skipBoot = () => {
    timelineRef.current?.progress(1);
    if (typeof window !== 'undefined') {
      sessionStorage.setItem(BOOT_SESSION_KEY, '1');
    }
    onComplete();
  };

  return { skipBoot };
}
