import type { Metadata } from 'next';
import { ScreenshotBlock } from '@/components/im/screenshot-block';

// The document viewer (Information Memorandum / Acquisition Report) is a
// standalone, distraction-free page — no site header or footer, just the document.
export const metadata: Metadata = {
  title: 'Blackmont Advisory',
  robots: { index: false, follow: false },
};

export default function ViewerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {/* Block Ctrl+P / "Save as PDF" for recipients — the document is hidden in
          print so the page comes out blank. Brokers print from the admin panel. */}
      <style>{`@media print {
        .im-viewer-content { display: none !important; }
      }`}</style>
      {/* Same idea for screenshots: the page turns white on screenshot keys. */}
      <ScreenshotBlock />
      <div className='im-viewer-content min-h-dvh bg-canvas'>
        {children}
      </div>
    </>
  );
}
