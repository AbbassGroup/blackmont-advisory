'use client';

import { useEffect, useId, useRef, useSyncExternalStore, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { Lock } from 'lucide-react';
import { landingFontVariables } from '@/components/landing/fonts';
import { LandingButton } from '@/components/landing/presentation';
import { cn } from '@/lib/utils';
import { createContentShield, SHIELD_CSS, SHIELD_ID, type ShieldActivity } from '@/lib/content-shield';

const subscribeNoop = () => () => {};

/**
 * Hides confidential content whenever the window loses focus or a screenshot
 * shortcut is pressed, and reports suspicious actions via `onActivity`
 * (see lib/content-shield.ts). Mount only while the document is on screen.
 */
export function ContentShield({ children, onActivity }: { children: ReactNode; onActivity?: (type: ShieldActivity) => void }) {
  const isClient = useSyncExternalStore(subscribeNoop, () => true, () => false);
  const overlayRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const onActivityRef = useRef(onActivity);
  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => { onActivityRef.current = onActivity; }, [onActivity]);

  useEffect(() => {
    if (!isClient || !overlayRef.current || !buttonRef.current) return;
    const shield = createContentShield({
      overlay: overlayRef.current,
      button: buttonRef.current,
      report: (type) => onActivityRef.current?.(type),
    });
    return shield.dispose;
  }, [isClient]);

  return (
    <>
      <style>{SHIELD_CSS}</style>
      {children}
      {isClient && createPortal(
        <div
          id={SHIELD_ID}
          ref={overlayRef}
          role='dialog'
          aria-modal='true'
          aria-labelledby={titleId}
          aria-describedby={descriptionId}
          className={cn(landingFontVariables, 'pointer-events-auto fixed inset-0 z-[2147483647] items-center justify-center overflow-y-auto bg-midnight p-6 font-advisory-body text-white')}
        >
          <div className='flex max-w-md flex-col items-center gap-4 text-center'>
            <Lock aria-hidden='true' className='size-8 text-gilt' />
            <h2 id={titleId} className='m-0 font-advisory-heading text-[23px] leading-[1.4] font-bold text-white'>Memorandum hidden</h2>
            <p id={descriptionId} className='m-0 mb-2 text-base leading-[1.75] text-white/85'>
              For confidentiality, this Information Memorandum is hidden while this window isn&apos;t in use. Screenshots and screen recordings are not permitted.
            </p>
            <LandingButton ref={buttonRef} variant='gilt' size='compact' className='focus-visible:outline-white'>Continue reading</LandingButton>
          </div>
        </div>,
        document.body,
      )}
    </>
  );
}
