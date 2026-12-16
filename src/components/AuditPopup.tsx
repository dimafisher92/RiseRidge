'use client';

import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { trackEvent } from '@/lib/track';

const BOOKING_URL =
  'https://crm.iultelesalesmastery.com/widget/booking/h9zSv2nhRFUiNJZkzvrW';

// UTM tags so the CRM records website bookings and the page they came from.
// utm_content = page where the popup was opened, utm_term = session landing page.
function bookingSrc(): string {
  const params = new URLSearchParams({
    utm_source: 'riseridge.io',
    utm_medium: 'website',
    utm_campaign: 'website-booking',
  });
  if (typeof window !== 'undefined') {
    params.set('utm_content', window.location.pathname);
    try {
      const landing = sessionStorage.getItem('rr_landing');
      if (landing) params.set('utm_term', landing);
    } catch {
      // sessionStorage can be blocked; the booking still works without it
    }
  }
  return `${BOOKING_URL}?${params.toString()}`;
}

interface AuditPopupContextType {
  isOpen: boolean;
  open: () => void;
  close: () => void;
}

const AuditPopupContext = createContext<AuditPopupContextType | null>(null);

export function useAuditPopup() {
  const ctx = useContext(AuditPopupContext);
  if (!ctx) throw new Error('useAuditPopup must be used within AuditPopupProvider');
  return ctx;
}

export function AuditPopupProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [src, setSrc] = useState(BOOKING_URL);

  const open = useCallback(() => {
    trackEvent('audit_popup_open');
    setSrc(bookingSrc());
    setIsOpen(true);
  }, []);
  const close = useCallback(() => setIsOpen(false), []);

  // Lock body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Close on Escape key
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, close]);

  return (
    <AuditPopupContext.Provider value={{ isOpen, open, close }}>
      {children}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
            onClick={close}
            role="dialog"
            aria-modal="true"
            aria-label="Book a free audit"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-2xl rounded-[6px] border border-line bg-panel overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={close}
                className="absolute top-3 right-3 z-10 rounded-full p-2 text-subtle transition-colors hover:text-ink hover:bg-black/5"
                aria-label="Close"
              >
                <X size={20} />
              </button>
              <iframe
                src={src}
                title="Book a free audit"
                className="w-full h-[80vh] md:h-[700px]"
                allow="camera; microphone"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </AuditPopupContext.Provider>
  );
}
