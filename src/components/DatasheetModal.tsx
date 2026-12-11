import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Cpu, Download, ShieldCheck, X } from 'lucide-react';
import { useCurrency } from '../context/CurrencyContext';
import type { WatchModel } from '../data/watches';
import { useModalBehavior } from '../hooks/useModalBehavior';

interface DatasheetModalProps {
  isOpen: boolean;
  onClose: () => void;
  watch: WatchModel;
  onReserveCaliber: () => void;
}

export function DatasheetModal({
  isOpen,
  onClose,
  watch,
  onReserveCaliber,
}: DatasheetModalProps) {
  const { formatPrice, currentConfig } = useCurrency();
  useModalBehavior(isOpen, onClose);

  const specRows = [
    { label: 'Caliber', value: watch.technicalSpecs.caliber },
    { label: 'Escapement', value: watch.technicalSpecs.escapement },
    { label: 'Power Reserve', value: watch.technicalSpecs.powerReserve },
    { label: 'Frequency', value: watch.technicalSpecs.frequency },
    { label: 'Jewels', value: watch.technicalSpecs.jewels },
    { label: 'Total Components', value: watch.technicalSpecs.components },
    { label: 'Case Dimensions', value: watch.technicalSpecs.dimensions },
    { label: 'Crystal', value: watch.technicalSpecs.crystal },
    { label: 'Water Resistance', value: watch.technicalSpecs.waterResistance },
    { label: 'Case Material', value: watch.technicalSpecs.caseMaterial },
  ];

  const handleDownloadSpecSheet = () => {
    const lines = [
      '========================================================================',
      'KRONOS HAUTE HORLOGERIE GENEVE — TECHNICAL CALIBER DOSSIER',
      '========================================================================',
      `Model:            ${watch.name}`,
      `Reference Code:   ${watch.referenceCode}`,
      `Edition:          ${watch.edition}`,
      `Guide Price:      ${formatPrice(watch.basePriceUsd)} (${currentConfig.code})`,
      '',
      'HOROLOGICAL SPECIFICATIONS',
      '------------------------------------------------------------------------',
      ...specRows.map(
        (row) => `${row.label.padEnd(20, ' ')}: ${row.value}`
      ),
      `${'Architecture'.padEnd(20, ' ')}: ${watch.technicalSpecs.architecture}`,
      `${'Bridges & Finish'.padEnd(20, ' ')}: ${watch.technicalSpecs.bridges}`,
      `${'Oscillator'.padEnd(20, ' ')}: ${watch.technicalSpecs.balance}`,
      `${'Chronometry'.padEnd(20, ' ')}: ${watch.technicalSpecs.tolerance}`,
      `${'Strap & Clasp'.padEnd(20, ' ')}: ${watch.technicalSpecs.strap}`,
      '------------------------------------------------------------------------',
      'KRONOS ATELIER GENEVE · RUE DU RHONE 42, 1204 GENEVE · SWITZERLAND',
    ];

    const blob = new Blob([lines.join('\n')], {
      type: 'text/plain;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `KRONOS-${watch.referenceCode}-${watch.name.replace(/\s+/g, '-')}-Spec-Sheet.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="datasheet-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#030508]/80 backdrop-blur-md"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-3xl overflow-hidden rounded-2xl border border-white/10 bg-[#0B0F17]/95 shadow-[0_28px_90px_rgba(0,0,0,0.85)] backdrop-blur-xl"
          >
            <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#C9A96E]/65 to-transparent" />

            {/* Header */}
            <div className="flex items-start justify-between border-b border-white/10 px-6 py-5 sm:px-8">
              <div>
                <div className="mb-1.5 flex items-center gap-2 font-mono text-[10px] tracking-[0.24em] text-[#C9A96E] uppercase">
                  <Cpu className="h-3.5 w-3.5" />
                  <span>TECHNICAL CALIBER DATASHEET // {watch.referenceCode}</span>
                </div>
                <h2
                  id="datasheet-modal-title"
                  className="font-sans text-xl font-semibold tracking-tight text-white sm:text-2xl"
                >
                  {watch.name}{' '}
                  <span className="font-serif font-normal text-[#E2C48E] italic">
                    Dossier
                  </span>
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer rounded-full border border-white/10 p-2 text-slate-400 transition-colors hover:border-[#C9A96E]/50 hover:text-white"
                aria-label="Close technical datasheet"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* 2-Column Structured Specification Table */}
            <div className="max-h-[65vh] overflow-y-auto px-6 py-6 sm:px-8">
              <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 sm:grid-cols-2">
                {specRows.map((row) => (
                  <div
                    key={row.label}
                    className="flex flex-col justify-between bg-[#080C13] px-4 py-3.5"
                  >
                    <span className="font-mono text-[10px] tracking-[0.2em] text-slate-500 uppercase">
                      {row.label}
                    </span>
                    <span className="mt-1 font-mono text-xs leading-relaxed text-slate-100">
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#C9A96E]/20 bg-[#C9A96E]/[0.05] px-4 py-3.5">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-[#C9A96E]" />
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.18em] text-[#E2C48E] uppercase">
                      {watch.edition}
                    </p>
                    <p className="font-mono text-[11px] text-slate-400">
                      {watch.technicalSpecs.tolerance}
                    </p>
                  </div>
                </div>
                <span className="font-mono text-sm font-medium text-white">
                  {formatPrice(watch.basePriceUsd)}
                </span>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#070A10]/85 px-6 py-4 sm:px-8">
              <button
                type="button"
                onClick={handleDownloadSpecSheet}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-4 py-2 font-mono text-[10px] tracking-[0.18em] text-slate-200 uppercase transition-colors hover:border-[#C9A96E]/50 hover:text-[#E2C48E]"
              >
                <Download className="h-3.5 w-3.5 text-[#C9A96E]" />
                <span>Download Spec Sheet</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onReserveCaliber();
                }}
                className="group inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#C9A96E]/60 bg-[#C9A96E]/15 px-5 py-2 font-mono text-[10px] font-medium tracking-[0.18em] text-[#E2C48E] uppercase transition-all hover:border-[#E2C48E] hover:bg-[#C9A96E]/25 hover:text-white hover:shadow-[0_0_24px_rgba(201,169,110,0.25)]"
              >
                <span>Reserve This Caliber</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
