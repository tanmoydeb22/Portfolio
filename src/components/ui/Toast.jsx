import { AnimatePresence, m } from 'framer-motion';
import { Check, X } from 'lucide-react';

const EASE = [0.16, 1, 0.3, 1];

export default function Toast({ toast, onDismiss }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed bottom-6 right-5 z-[95] sm:right-8"
    >
      <AnimatePresence>
        {toast && (
          <m.div
            key={toast.id}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 14 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="pointer-events-auto flex max-w-sm items-center gap-3 border border-[#FFB347]/50 bg-[#121216] px-4 py-3 text-base text-[#EDEAE3] shadow-[0_20px_60px_rgba(0,0,0,0.65)]"
          >
            <span
              aria-hidden="true"
              className="flex h-6 w-6 shrink-0 items-center justify-center bg-[#FFB347] text-[#0A0A0C]"
            >
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span className="leading-snug">{toast.message}</span>
            <button
              type="button"
              onClick={onDismiss}
              aria-label="Dismiss notification"
              className="ml-1 text-[#B8B4AA] transition-colors hover:text-[#EDEAE3]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}
