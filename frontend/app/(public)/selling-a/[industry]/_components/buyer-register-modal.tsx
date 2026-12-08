'use client';

import { XIcon } from 'lucide-react';
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { ContactForm } from '@/components/landing/contact-form';
import { landingButtonVariants } from '@/components/landing/presentation';

/**
 * "Register as a buyer" button that opens the same buyer enquiry form used on
 * the /buying-a-business pages, in a modal, so the visitor stays on the page.
 */
export function BuyerRegisterModal({ industry }: { industry: string }) {
  return (
    <Dialog>
      <DialogTrigger className={landingButtonVariants()}>Register as a buyer</DialogTrigger>
      <DialogContent
        showCloseButton={false}
        className='max-h-[calc(100dvh-2rem)] gap-0 overflow-y-auto rounded-none bg-midnight p-0 ring-0 sm:max-w-[520px]'
      >
        <DialogTitle className='sr-only'>Register as a buyer</DialogTitle>
        <DialogDescription className='sr-only'>
          Tell us what you are looking for and we will contact you when {industry} that fits
          your brief comes up.
        </DialogDescription>
        <ContactForm lockedType='buy' headingAs='h2' />
        <DialogClose
          aria-label='Close'
          className='absolute top-4 right-4 inline-flex size-9 cursor-pointer items-center justify-center text-white/80 transition-colors hover:text-gilt focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gilt'
        >
          <XIcon aria-hidden='true' className='size-5' />
        </DialogClose>
      </DialogContent>
    </Dialog>
  );
}
