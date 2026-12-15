import React, { useEffect } from 'react';
import { X, Download, ExternalLink, ArrowRight, FileText, ShieldCheck } from 'lucide-react';
import { m as motion, AnimatePresence } from 'framer-motion';

const MotionDiv = motion.div as any;

export const OFFICIAL_ESD_PROPOSAL_URL =
  'assets/aistudio/Carter_Energy_Solutions_ESD_Funding_Proposal_09d1b3e0.pdf';
export const OFFICIAL_ESD_PROPOSAL_FILENAME =
  'Carter_Energy_Solutions_ESD_Funding_Proposal.pdf';

interface EsdProposalModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRequestBriefing?: () => void;
}

export const EsdProposalModal: React.FC<EsdProposalModalProps> = ({
  isOpen,
  onClose,
  onRequestBriefing,
}) => {
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <MotionDiv
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 bg-brand-black/85 backdrop-blur-sm z-[70] flex items-center justify-center p-2 sm:p-4 md:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="esd-proposal-modal-title"
        >
          <MotionDiv
            initial={{ opacity: 0, scale: 0.98, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: 12 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e: React.MouseEvent) => e.stopPropagation()}
            className="w-full max-w-6xl h-[92vh] bg-brand-ivory dark:bg-brand-black border border-brand-forest/20 dark:border-brand-gold/30 rounded-sm shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Modal Header */}
            <div className="px-4 sm:px-6 py-4 border-b border-brand-forest/15 dark:border-white/10 bg-white dark:bg-brand-charcoal flex flex-wrap items-center justify-between gap-3 shrink-0">
              <div className="min-w-0">
                <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-brand-gold-dark dark:text-brand-gold flex items-center gap-2">
                  <FileText className="w-3.5 h-3.5 shrink-0" />
                  <span>OFFICIAL BOARDROOM PROPOSAL · 7 PAGES · B-BBEE LEVEL 1</span>
                </div>
                <h2
                  id="esd-proposal-modal-title"
                  className="text-lg sm:text-xl font-serif font-semibold text-brand-forest dark:text-brand-ivory truncate mt-0.5"
                >
                  Turnkey Supply-Chain Solar &amp; Scope 3 Decarbonisation
                </h2>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={OFFICIAL_ESD_PROPOSAL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-sm border border-brand-forest/20 dark:border-white/15 hover:border-brand-gold text-brand-forest dark:text-brand-ivory hover:text-brand-gold-dark dark:hover:text-brand-gold font-mono text-[11px] uppercase tracking-wider transition-colors min-h-[42px] whitespace-nowrap shrink-0"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Open Full Tab</span>
                </a>

                <a
                  href={OFFICIAL_ESD_PROPOSAL_URL}
                  download={OFFICIAL_ESD_PROPOSAL_FILENAME}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-sm bg-brand-gold hover:bg-brand-gold-light text-brand-forest font-mono text-[11px] font-bold uppercase tracking-wider transition-colors min-h-[42px] whitespace-nowrap shrink-0"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download PDF</span>
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close proposal preview"
                  className="p-2.5 rounded-sm border border-brand-forest/15 dark:border-white/15 text-brand-charcoal dark:text-brand-sage hover:text-brand-forest dark:hover:text-brand-ivory hover:border-brand-gold transition-colors min-w-[42px] min-h-[42px] flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Mobile Notice Bar for iOS Safari / Mobile Chrome Inline PDF Reliability */}
            <div className="px-4 py-2.5 bg-brand-forest text-brand-ivory border-b border-brand-gold/25 flex flex-wrap items-center justify-between gap-2 text-xs sm:hidden shrink-0">
              <span className="font-light text-brand-sage">
                Viewing on mobile? Open full 7-page PDF natively for smooth pinch-zoom.
              </span>
              <a
                href={OFFICIAL_ESD_PROPOSAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[11px] font-bold uppercase tracking-wider text-brand-gold underline whitespace-nowrap"
              >
                Open Native PDF
              </a>
            </div>

            {/* Embedded 7-Page PDF Viewport */}
            <div className="flex-1 bg-brand-charcoal/10 dark:bg-brand-black relative min-h-0">
              <object
                data={`${OFFICIAL_ESD_PROPOSAL_URL}#view=FitH`}
                type="application/pdf"
                className="w-full h-full block"
                aria-label="Carter Energy Solutions 7-Page Corporate ESD Funding Proposal PDF"
              >
                <iframe
                  src={`${OFFICIAL_ESD_PROPOSAL_URL}#view=FitH`}
                  title="Carter Energy Solutions 7-Page Corporate ESD Funding Proposal PDF"
                  className="w-full h-full border-0"
                />
                {/* Graceful fallback if browser blocks inline PDF plugins */}
                <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center bg-brand-ivory dark:bg-brand-black">
                  <FileText className="w-12 h-12 text-brand-gold-dark dark:text-brand-gold mb-4" />
                  <h3 className="text-2xl font-serif font-semibold text-brand-forest dark:text-brand-ivory mb-2">
                    7-Page Boardroom ESD Proposal Ready
                  </h3>
                  <p className="text-sm text-brand-charcoal/80 dark:text-brand-sage max-w-md mb-6 font-light leading-relaxed">
                    Your browser prefers opening PDF documents externally. Use either button below to inspect or save the complete 7-page Carter Energy Solutions ESD Funding &amp; EPC Proposal.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={OFFICIAL_ESD_PROPOSAL_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-brand-gold text-brand-forest px-6 py-3 rounded-sm font-mono text-xs font-bold uppercase tracking-widest"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Open 7-Page PDF</span>
                    </a>
                    <a
                      href={OFFICIAL_ESD_PROPOSAL_URL}
                      download={OFFICIAL_ESD_PROPOSAL_FILENAME}
                      className="inline-flex items-center gap-2 border border-brand-forest/25 dark:border-brand-gold/40 text-brand-forest dark:text-brand-ivory px-6 py-3 rounded-sm font-mono text-xs font-semibold uppercase tracking-widest"
                    >
                      <Download className="w-4 h-4" />
                      <span>Download PDF</span>
                    </a>
                  </div>
                </div>
              </object>
            </div>

            {/* Modal Footer */}
            <div className="px-4 sm:px-6 py-3.5 border-t border-brand-forest/15 dark:border-white/10 bg-white dark:bg-brand-charcoal flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-2 text-xs text-brand-charcoal/75 dark:text-brand-sage">
                <ShieldCheck className="w-4 h-4 text-brand-gold-dark dark:text-brand-gold shrink-0" />
                <span>
                  Carter Energy Solutions (Pty) Ltd · CIPC 2025/852718/07 · 1-Business-Day Corporate ESD Response SLA
                </span>
              </div>

              {onRequestBriefing && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onRequestBriefing();
                  }}
                  className="inline-flex items-center justify-center gap-2 bg-brand-forest dark:bg-brand-gold hover:bg-brand-gold dark:hover:bg-brand-gold-light text-brand-ivory dark:text-brand-forest hover:text-brand-forest px-5 py-2.5 rounded-sm font-mono text-xs font-bold uppercase tracking-widest transition-colors min-h-[42px] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Schedule 20-Min ESD Alignment Briefing</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </MotionDiv>
        </MotionDiv>
      )}
    </AnimatePresence>
  );
};
