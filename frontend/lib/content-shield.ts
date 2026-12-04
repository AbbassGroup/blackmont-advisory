/**
 * Content shield for confidential documents (Information Memorandum viewers).
 *
 * Browsers cannot block OS-level screenshots or screen recording, so this:
 *  - hides the whole page (every <body> child except the shield overlay)
 *    whenever the window loses focus or the tab is hidden — the moment a
 *    snipping tool, screen recorder or other app takes over — and keeps it
 *    hidden until the reader deliberately continues;
 *  - hides it pre-emptively while a screenshot chord is held (Win on Windows,
 *    Cmd+Shift / Win+Shift everywhere), so the capture gets the overlay;
 *  - blocks print/save/copy/context-menu/drag/dev-tools shortcuts; and
 *  - reports suspicious actions through `report` for the broker's log.
 *
 * The PDF viewer rendered by the backend (backend/utils/emailTemplates.js,
 * imShieldScript) carries a plain-JS copy of this logic — keep the two in step.
 */

export const SHIELD_ACTIVITY_TYPES = [
  'screenshot_key',
  'screenshot_shortcut',
  'print_attempt',
  'save_attempt',
  'copy_attempt',
  'devtools_attempt',
  'left_page',
] as const;

export type ShieldActivity = (typeof SHIELD_ACTIVITY_TYPES)[number];

/** Set on <html> while the document is hidden. */
export const SHIELD_ATTR = 'data-im-shield';
/** id of the overlay element; it must be a direct child of <body>. */
export const SHIELD_ID = 'im-content-shield';

/** Global CSS the overlay relies on (render once, anywhere in the page). */
export const SHIELD_CSS = `html[${SHIELD_ATTR}] body > *:not(#${SHIELD_ID}) { visibility: hidden !important; }
#${SHIELD_ID} { display: none; }
html[${SHIELD_ATTR}] #${SHIELD_ID} { display: flex; }`;

const THROTTLE_MS: Partial<Record<ShieldActivity, number>> = { left_page: 30_000 };
const DEFAULT_THROTTLE_MS = 3_000;
const CAPTURE_WINDOW_MS = 1_500;
const IFRAME_POLL_MS = 400;
const CLIPBOARD_NOTICE = 'Screen capture is not permitted on this confidential document.';

const isEditable = (target: EventTarget | null) =>
  target instanceof Element && Boolean(target.closest('input, textarea, select, [contenteditable=""], [contenteditable="true"]'));
const isModifier = (key: string) => ['Meta', 'OS', 'Shift', 'Control', 'Alt', 'AltGraph'].includes(key);

function detectWindows() {
  const nav = navigator as Navigator & { userAgentData?: { platform?: string } };
  return /win/i.test(nav.userAgentData?.platform || nav.platform || '');
}

export type ContentShield = { resume: () => void; dispose: () => void };

export function createContentShield({
  overlay,
  button,
  report,
}: {
  overlay: HTMLElement;
  /** The "Continue reading" control; receives focus while hidden. */
  button: HTMLElement;
  report?: (type: ShieldActivity) => void;
}): ContentShield {
  const root = document.documentElement;
  const isWindows = detectWindows();
  let locked = false;
  let peeking = false;
  let disposed = false;
  // Some embedded browsers always report document.hasFocus() === false; once
  // seen, stop trusting it so the reader isn't locked out in a loop.
  let focusUnreliable = false;
  let combo = false;
  let comboKeySeen = false;
  let comboAt = 0;
  let lastFocus: Element | null = null;
  const lastSent: Partial<Record<ShieldActivity, number>> = {};

  const send = (type: ShieldActivity) => {
    if (!report) return;
    const now = Date.now();
    if (now - (lastSent[type] || 0) < (THROTTLE_MS[type] ?? DEFAULT_THROTTLE_MS)) return;
    lastSent[type] = now;
    try { report(type); } catch { /* logging must never break the viewer */ }
  };

  const apply = () => {
    if (disposed) return;
    if (locked || peeking) root.setAttribute(SHIELD_ATTR, '');
    else root.removeAttribute(SHIELD_ATTR);
  };

  const capturing = () => combo || Date.now() - comboAt < CAPTURE_WINDOW_MS;

  const lock = (type?: ShieldActivity) => {
    if (type) send(type);
    if (disposed || locked) return;
    locked = true;
    peeking = false;
    combo = false;
    lastFocus = document.activeElement;
    // An open modal (e.g. the contents sheet) may have aria-hidden its siblings.
    overlay.removeAttribute('aria-hidden');
    apply();
    button.focus({ preventScroll: true });
  };

  const resume = () => {
    if (disposed) return;
    if (locked && !document.hasFocus()) focusUnreliable = true;
    const wasLocked = locked;
    locked = false;
    peeking = false;
    combo = false;
    apply();
    // Never hand focus back to an embed: key presses inside a cross-origin
    // iframe are invisible to the page, so screenshot chords would go unseen.
    if (wasLocked && lastFocus instanceof HTMLElement && lastFocus !== document.body && lastFocus.tagName !== 'IFRAME' && lastFocus.isConnected) {
      lastFocus.focus({ preventScroll: true });
    }
    lastFocus = null;
  };

  const peek = () => { if (!locked && !peeking) { peeking = true; apply(); } };
  const unpeek = () => { if (peeking && !locked) { peeking = false; apply(); } };

  const clearClipboard = () => {
    try { void navigator.clipboard?.writeText(CLIPBOARD_NOTICE).catch(() => {}); } catch { /* unsupported */ }
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (disposed) return;
    const k = e.key || '';
    const c = e.code || '';
    const lower = k.toLowerCase();
    const mod = e.ctrlKey || e.metaKey;

    if (k === 'PrintScreen' || c === 'PrintScreen') { e.preventDefault(); clearClipboard(); lock('screenshot_key'); return; }

    if (e.metaKey && e.shiftKey && !combo) { combo = true; comboKeySeen = false; comboAt = Date.now(); peek(); }
    else if (combo && !isModifier(k)) comboKeySeen = true;
    if (isWindows && (k === 'Meta' || k === 'OS')) peek();

    if (e.metaKey && e.shiftKey && (/^Digit[3-6]$/.test(c) || c === 'KeyS')) { e.preventDefault(); lock('screenshot_shortcut'); return; }
    if (mod && !e.altKey && !e.shiftKey && (c === 'KeyP' || lower === 'p')) { e.preventDefault(); send('print_attempt'); return; }
    if (mod && !e.altKey && (c === 'KeyS' || lower === 's')) { e.preventDefault(); send('save_attempt'); return; }
    if (
      k === 'F12'
      || (e.ctrlKey && e.shiftKey && /^Key[IJC]$/.test(c))
      || (e.metaKey && e.altKey && /^Key[IJCU]$/.test(c))
      || (e.ctrlKey && !e.shiftKey && !e.altKey && (c === 'KeyU' || lower === 'u'))
    ) { e.preventDefault(); send('devtools_attempt'); return; }
    if (mod && !e.altKey && !e.shiftKey && (c === 'KeyC' || c === 'KeyX' || lower === 'c' || lower === 'x') && !isEditable(e.target)) send('copy_attempt');

    // Keyboard resume from anywhere — focus may be held by an open modal's trap.
    // (Enter/Space on the button itself already trigger its click.)
    if (locked && (k === 'Escape' || (e.target !== button && (k === 'Enter' || k === ' ')))) {
      e.preventDefault();
      e.stopPropagation();
      resume();
    }
  };

  const onKeyUp = (e: KeyboardEvent) => {
    if (disposed) return;
    const k = e.key || '';
    if (k === 'PrintScreen' || e.code === 'PrintScreen') { clearClipboard(); lock('screenshot_key'); return; }
    if (k !== 'Meta' && k !== 'OS' && k !== 'Shift') return;
    if (combo && !(e.metaKey && e.shiftKey)) {
      combo = false;
      // Cmd+Shift+3/4/5 (macOS) and Win+Shift+S never reach the page: a
      // Meta+Shift press released with no other key seen is a capture shortcut.
      if (!comboKeySeen) { lock('screenshot_shortcut'); return; }
    }
    if (!(isWindows ? e.metaKey : e.metaKey && e.shiftKey)) unpeek();
  };

  const onPointerDown = (e: PointerEvent) => { if (peeking && !e.metaKey) { combo = false; unpeek(); } };

  const onBlur = () => {
    window.setTimeout(() => {
      if (disposed || locked) return;
      const active = document.activeElement;
      if (active instanceof HTMLElement && active.tagName === 'IFRAME') {
        // Focus moved into an embedded video, not away from the page. Take it
        // back (the click still reaches the player) so key presses stay visible.
        active.blur();
        return;
      }
      if (!focusUnreliable && document.hasFocus()) return;
      lock(capturing() ? 'screenshot_shortcut' : 'left_page');
    }, 0);
  };
  const onVisibility = () => { if (document.visibilityState === 'hidden') lock(capturing() ? 'screenshot_shortcut' : 'left_page'); };
  const onPageHide = () => lock();
  const onCopy = (e: ClipboardEvent) => { if (disposed || isEditable(e.target)) return; e.preventDefault(); send('copy_attempt'); };
  const onContextMenu = (e: MouseEvent) => { if (!disposed && !isEditable(e.target)) e.preventDefault(); };
  const onDragStart = (e: DragEvent) => { if (!disposed && !isEditable(e.target)) e.preventDefault(); };
  const onBeforePrint = () => { if (!disposed) send('print_attempt'); };

  // A focused cross-origin iframe swallows the parent's blur event; poll so
  // switching apps while a video has focus still hides the document.
  const poll = window.setInterval(() => {
    if (disposed || locked || focusUnreliable) return;
    if (document.activeElement?.tagName === 'IFRAME' && !document.hasFocus()) lock(capturing() ? 'screenshot_shortcut' : 'left_page');
  }, IFRAME_POLL_MS);

  button.addEventListener('click', resume);
  window.addEventListener('keydown', onKeyDown, true);
  window.addEventListener('keyup', onKeyUp, true);
  window.addEventListener('pointerdown', onPointerDown, true);
  window.addEventListener('blur', onBlur);
  window.addEventListener('pagehide', onPageHide);
  window.addEventListener('beforeprint', onBeforePrint);
  document.addEventListener('visibilitychange', onVisibility);
  document.addEventListener('copy', onCopy, true);
  document.addEventListener('cut', onCopy, true);
  document.addEventListener('contextmenu', onContextMenu, true);
  document.addEventListener('dragstart', onDragStart, true);

  // Opened in a background tab or without focus: start hidden.
  if (document.visibilityState === 'hidden' || !document.hasFocus()) lock();

  return {
    resume,
    dispose: () => {
      disposed = true;
      window.clearInterval(poll);
      button.removeEventListener('click', resume);
      window.removeEventListener('keydown', onKeyDown, true);
      window.removeEventListener('keyup', onKeyUp, true);
      window.removeEventListener('pointerdown', onPointerDown, true);
      window.removeEventListener('blur', onBlur);
      window.removeEventListener('pagehide', onPageHide);
      window.removeEventListener('beforeprint', onBeforePrint);
      document.removeEventListener('visibilitychange', onVisibility);
      document.removeEventListener('copy', onCopy, true);
      document.removeEventListener('cut', onCopy, true);
      document.removeEventListener('contextmenu', onContextMenu, true);
      document.removeEventListener('dragstart', onDragStart, true);
      root.removeAttribute(SHIELD_ATTR);
    },
  };
}
