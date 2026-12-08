import { SectionShell, bodyText } from '@/components/landing/tabbed-page/section-shell';
import { aOrAn, lowerLabel } from '@/lib/data/industry-states';
import { BuyerRegisterModal } from './buyer-register-modal';

type BuyerRegisterProps = {
  /** Industry label, e.g. "Allied Health Practice". */
  label: string;
  /** Where the buyer is looking, e.g. "Victoria" or "Australia". */
  place: string;
};

/**
 * Many visitors reach these seller guides from "<industry> for sale <city>"
 * searches. This gives them a next step: the buyer enquiry form, in a modal.
 */
export function IndustryBuyerRegister({ label, place }: BuyerRegisterProps) {
  const industry = lowerLabel(label);
  const withArticle = `${aOrAn(industry)} ${industry}`;
  return (
    <SectionShell id='buying' tone='canvas' heading={`Looking to buy ${withArticle} in ${place}?`}>
      <div className='grid max-w-[960px] gap-5'>
        <p className={bodyText}>
          We act for buyers as well as sellers. As well as advertised listings, we
          find businesses through broker networks and direct, off-market
          approaches to owners, so some opportunities never reach the open market.
        </p>
        <p className={bodyText}>
          Tell us what you are looking for and we will contact you when {withArticle}{' '}
          that fits your brief comes up.
        </p>
        <div className='mt-2'>
          <BuyerRegisterModal industry={withArticle} />
        </div>
      </div>
    </SectionShell>
  );
}
