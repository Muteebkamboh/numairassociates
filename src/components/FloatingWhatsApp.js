import { motion } from 'framer-motion';
import { contactDetails } from '../data/content';
import BrandIcon from './BrandIcon';
import { ease } from './ui';

/*
  Floating WhatsApp button, fixed at the bottom-right of every page (as on the reference site).
  Icon only: the official WhatsApp mark on its green disc, inside a round charcoal button with a
  fine gold ring. It sits below the navbar and its menu (z-40 vs z-50).
  The chat opens with a pre-filled message (see contactDetails.whatsappHref in data/content.js).
*/
function FloatingWhatsApp() {
  return (
    // The wrapper handles the entrance; the link itself handles the hover lift
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.8, ease }}
      style={{ bottom: 'calc(1.25rem + env(safe-area-inset-bottom, 0px))' }}
      className="fixed right-4 z-40 sm:right-6"
    >
      <a
        href={contactDetails.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Numair Associates on WhatsApp (opens in a new tab)"
        className="group flex h-[60px] w-[60px] items-center justify-center rounded-full border border-gold/40 bg-ink/95 shadow-[0_18px_40px_-16px_rgba(0,0,0,0.55)] backdrop-blur-sm transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-gold hover:shadow-[0_22px_44px_-14px_rgba(0,0,0,0.6)]"
      >
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white transition-transform duration-300 group-hover:scale-105">
          <BrandIcon name="whatsapp" className="h-6 w-6" />
        </span>
      </a>
    </motion.div>
  );
}

export default FloatingWhatsApp;
