'use client';

import { useEffect, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';

/**
 * Turns the page white when a screenshot shortcut is pressed — the screenshot
 * equivalent of the Ctrl+P print block in app/(viewer)/layout.tsx.
 *
 * - Windows: Print Screen, and the Windows key (so Win+Shift+S / Win+PrtSc
 *   capture a blank page — the OS swallows the final key, so we act on Win).
 * - macOS: Cmd+Shift held (Cmd+Shift+3/4/5 never reach the page).
 *
 * After a confirmed attempt the page stays white until the reader clicks or
 * presses Enter/Escape. Browsers cannot see third-party capture apps (Loom,
 * ShareX…) or phone screenshots, so those are out of reach.
 *
 * The backend PDF viewer (backend/utils/emailTemplates.js) carries a plain-JS
 * copy of this logic — keep the two in step.
 */
const ATTR = 'data-screenshot-block';
const ID = 'screenshot-block';
const CSS = `html[${ATTR}] body > *:not(#${ID}) { visibility: hidden !important; }
#${ID} { display: none; }
html[${ATTR}] #${ID} { display: flex; }`;
const CLIPBOARD_NOTICE = 'Screenshots are not permitted on this confidential document.';

const subscribeNoop = () => () => {};
const isModifier = (key: string) => ['Meta', 'OS', 'Shift', 'Control', 'Alt', 'AltGraph'].includes(key);

export function ScreenshotBlock() {
  const isClient = useSyncExternalStore(subscribeNoop, () => true, () => false);

  useEffect(() => {
    if (!isClient) return;
    const root = document.documentElement;
    const nav = navigator as Navigator & { userAgentData?: { platform?: string } };
    const isWindows = /win/i.test(nav.userAgentData?.platform || nav.platform || '');
    let blank = false;
    let sticky = false; // a confirmed attempt: stay white until the reader clicks
    let chord = false; // Win/Cmd + Shift currently held
    let chordKeySeen = false;

    const show = (stay: boolean) => {
      if (stay) sticky = true;
      if (!blank) { blank = true; root.setAttribute(ATTR, ''); }
    };
    const hide = () => {
      if (sticky || !blank) return;
      blank = false;
      root.removeAttribute(ATTR);
    };
    const release = () => {
      sticky = false;
      chord = false;
      blank = false;
      root.removeAttribute(ATTR);
    };
    const clearClipboard = () => {
      try { void navigator.clipboard?.writeText(CLIPBOARD_NOTICE).catch(() => {}); } catch { /* unsupported */ }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      const k = e.key || '';
      const c = e.code || '';
      if (k === 'PrintScreen' || c === 'PrintScreen') { e.preventDefault(); clearClipboard(); show(true); return; }
      if (sticky && (k === 'Enter' || k === 'Escape' || k === ' ')) { e.preventDefault(); release(); return; }
      if (e.metaKey && e.shiftKey) {
        if (!chord) { chord = true; chordKeySeen = false; } else if (!isModifier(k)) chordKeySeen = true;
        if (/^Digit[3-6]$/.test(c) || c === 'KeyS') { e.preventDefault(); show(true); return; }
        show(false);
        return;
      }
      if (isWindows && (k === 'Meta' || k === 'OS')) show(false);
    };

    const onKeyUp = (e: KeyboardEvent) => {
      const k = e.key || '';
      if (k === 'PrintScreen' || e.code === 'PrintScreen') { clearClipboard(); show(true); return; }
      if (k !== 'Meta' && k !== 'OS' && k !== 'Shift') return;
      if (chord && !(e.metaKey && e.shiftKey)) {
        chord = false;
        // Nothing else reached the page, so the OS took the key: a capture shortcut.
        if (!chordKeySeen) { show(true); return; }
      }
      if (!(isWindows ? e.metaKey : e.metaKey && e.shiftKey)) hide();
    };

    const onPointerDown = (e: PointerEvent) => { if (blank && !e.metaKey) release(); };
    // Win key held when another window took over (Start menu, Win+Tab…): the
    // key-up never arrives, so un-blank when the reader comes back.
    const onFocus = () => { chord = false; hide(); };

    window.addEventListener('keydown', onKeyDown, true);
    window.addEventListener('keyup', onKeyUp, true);
    window.addEventListener('pointerdown', onPointerDown, true);
    window.addEventListener('focus', onFocus);
    return () => {
      window.removeEventListener('keydown', onKeyDown, true);
      window.removeEventListener('keyup', onKeyUp, true);
      window.removeEventListener('pointerdown', onPointerDown, true);
      window.removeEventListener('focus', onFocus);
      root.removeAttribute(ATTR);
    };
  }, [isClient]);

  return (
    <>
      <style>{CSS}</style>
      {isClient && createPortal(
        <div id={ID} role='status' aria-live='polite' className='pointer-events-auto fixed inset-0 z-[2147483647] cursor-pointer items-center justify-center bg-white p-6 text-center text-sm text-neutral-500'>
          Screenshots are disabled for this document. Click anywhere to continue.
        </div>,
        document.body,
      )}
    </>
  );
}
