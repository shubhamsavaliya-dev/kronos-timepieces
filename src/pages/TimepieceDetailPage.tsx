import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Eye,
  FileText,
  ZoomIn,
} from 'lucide-react';
import { DatasheetModal } from '../components/DatasheetModal';
import { ReserveModal } from '../components/ReserveModal';
import { useCurrency } from '../context/CurrencyContext';
import { FALLBACK_WATCH_IMAGE, WATCHES } from '../data/watches';

type InspectionMode = 'studio' | 'macro';

export function TimepieceDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { formatPrice } = useCurrency();
  const [inspectionMode, setInspectionMode] =
    useState<InspectionMode>('studio');
  const [reserveOpen, setReserveOpen] = useState(false);
  const [datasheetOpen, setDatasheetOpen] = useState(false);

  const watch = WATCHES.find(
    (item) => item.id === id || item.tabNumber === id
  );

  if (!watch) {
    return (
      <main className="mx-auto flex w-full max-w-[1600px] flex-1 flex-col items-center justify-center px-6 py-24 text-center md:px-12">
        <span className="font-mono text-xs tracking-[0.22em] text-[#C9A96E] uppercase">
          REGISTRY ENTRY NOT FOUND
        </span>
        <h1 className="mt-3 font-sans text-3xl font-bold text-white">
          Reference Unavailable
        </h1>
        <p className="mt-2 max-w-md text-sm text-slate-400">
          The requested timepiece reference could not be located in the 2026
          Geneva registry.
        </p>
        <Link
          to="/timepieces"
          className="mt-7 inline-flex items-center gap-2 rounded-full border border-[#C9A96E]/55 bg-[#C9A96E]/10 px-6 py-2.5 font-mono text-[11px] tracking-[0.18em] text-[#E2C48E] uppercase transition-colors hover:bg-[#C9A96E]/20 hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Return to Timepieces</span>
        </Link>
      </main>
    );
  }

  const fullSpecRows = [
    { label: 'Caliber', value: watch.technicalSpecs.caliber },
    { label: 'Escapement', value: watch.technicalSpecs.escapement },
    { label: 'Frequency', value: watch.technicalSpecs.frequency },
    { label: 'Power Reserve', value: watch.technicalSpecs.powerReserve },
    { label: 'Jewels', value: watch.technicalSpecs.jewels },
    { label: 'Total Components', value: watch.technicalSpecs.components },
    { label: 'Case Material', value: watch.technicalSpecs.caseMaterial },
    { label: 'Case Dimensions', value: watch.technicalSpecs.dimensions },
    { label: 'Crystal', value: watch.technicalSpecs.crystal },
    { label: 'Water Resistance', value: watch.technicalSpecs.waterResistance },
    { label: 'Chronometry', value: watch.technicalSpecs.tolerance },
    { label: 'Strap & Clasp', value: watch.technicalSpecs.strap },
    { label: 'Architecture', value: watch.technicalSpecs.architecture },
    { label: 'Bridges & Finish', value: watch.technicalSpecs.bridges },
  ];

  const isMacro = inspectionMode === 'macro';

  return (
    <main className="mx-auto w-full max-w-[1600px] flex-1 px-6 py-10 md:px-12 md:py-14">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="mb-8 flex items-center gap-2 font-mono text-[10px] tracking-[0.22em] text-slate-500 uppercase"
      >
        <Link
          to="/timepieces"
          className="transition-colors hover:text-[#E2C48E]"
        >
          TIMEPIECES
        </Link>
        <span>/</span>
        <span className="text-[#C9A96E]">{watch.name.toUpperCase()}</span>
      </nav>

      {/* Top Asymmetric Split (~55% Left Showcase / ~45% Right Specs & Actions) */}
      <section className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[55fr_45fr] lg:gap-12">
        {/* Left (~55%): Dark Studio Watch Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative flex min-h-[420px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#070A11] p-8 sm:min-h-[520px]"
        >
          {/* Ambient Glows */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background: isMacro
                ? 'radial-gradient(circle at center, rgba(201, 169, 110, 0.16) 0%, rgba(59, 130, 246, 0.08) 45%, transparent 72%)'
                : 'radial-gradient(circle at center, rgba(201, 169, 110, 0.10) 0%, rgba(59, 130, 246, 0.07) 45%, transparent 72%)',
            }}
          />

          {/* Subtle Technical Crosshair Rings */}
          <svg
            viewBox="0 0 500 500"
            className="pointer-events-none absolute h-[340px] w-[340px] sm:h-[440px] sm:w-[440px]"
            fill="none"
            aria-hidden="true"
          >
            <circle
              cx="250"
              cy="250"
              r="228"
              stroke="rgba(255,255,255,0.06)"
              strokeWidth="1"
              strokeDasharray="3 8"
            />
            <circle
              cx="250"
              cy="250"
              r="186"
              stroke="rgba(201,169,110,0.14)"
              strokeWidth="0.75"
            />
            <line
              x1="250"
              y1="6"
              x2="250"
              y2="34"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="0.75"
            />
            <line
              x1="250"
              y1="466"
              x2="250"
              y2="494"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="0.75"
            />
            <line
              x1="6"
              y1="250"
              x2="34"
              y2="250"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="0.75"
            />
            <line
              x1="466"
              y1="250"
              x2="494"
              y2="250"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="0.75"
            />
          </svg>

          {/* Top-left coordinate tag */}
          <div className="absolute top-5 left-5 z-20 flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-slate-400 uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C9A96E]" />
            <span>{watch.hudTag}</span>
          </div>

          {/* Top-right Studio View vs Macro Zoom Toggle */}
          <div className="absolute top-4 right-4 z-20 flex items-center rounded-full border border-white/10 bg-[#05070B]/90 p-1 backdrop-blur-md">
            <button
              type="button"
              onClick={() => setInspectionMode('studio')}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] tracking-[0.14em] uppercase transition-all ${
                !isMacro
                  ? 'bg-[#C9A96E]/20 text-[#E2C48E]'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Eye className="h-3 w-3" />
              <span>STUDIO VIEW</span>
            </button>
            <button
              type="button"
              onClick={() => setInspectionMode('macro')}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] tracking-[0.14em] uppercase transition-all ${
                isMacro
                  ? 'bg-[#C9A96E]/20 text-[#E2C48E]'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <ZoomIn className="h-3 w-3" />
              <span>MACRO ZOOM</span>
            </button>
          </div>

          {/* Floating Watch Image with Studio/Macro smooth scale */}
          <motion.div
            animate={{ y: [-5, 5, -5] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="relative z-10 flex items-center justify-center"
          >
            <motion.img
              src={watch.image}
              alt={watch.name}
              draggable={false}
              onError={(e) => {
                e.currentTarget.src = FALLBACK_WATCH_IMAGE;
              }}
              animate={{
                scale: isMacro ? 1.32 : watch.visualPreset.scale,
                rotate: isMacro ? 0 : watch.visualPreset.rotate,
              }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              style={{
                filter: isMacro
                  ? 'brightness(1.06) contrast(1.08) saturate(1.04)'
                  : watch.visualPreset.filter,
              }}
              className="h-72 w-72 rounded-2xl select-none object-cover shadow-[0_24px_60px_rgba(0,0,0,0.85)] sm:h-96 sm:w-96"
            />
          </motion.div>

          {/* Bottom-left inspection telemetry */}
          <div className="absolute bottom-4 left-5 z-20 font-mono text-[9px] tracking-[0.22em] text-slate-500 uppercase">
            {watch.coordinates} · {isMacro ? '1.32× MOVEMENT INSPECTION' : '1.00× STUDIO ELEVATION'}
          </div>
        </motion.div>

        {/* Right (~45%): Editorial Summary, Metrics & Working Actions */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-start"
        >
          {/* Allocation Status Pill + Edition Size */}
          <div className="mb-5 flex flex-wrap items-center gap-3">
            <span
              className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 font-mono text-[10px] tracking-[0.18em] uppercase ${
                watch.availability === 'Allocation Open'
                  ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-300'
                  : 'border-[#C9A96E]/45 bg-[#C9A96E]/10 text-[#E2C48E]'
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  watch.availability === 'Allocation Open'
                    ? 'bg-emerald-400'
                    : 'bg-[#C9A96E]'
                }`}
              />
              <span>{watch.availability}</span>
            </span>

            <span className="font-mono text-[10px] tracking-[0.18em] text-slate-400 uppercase">
              {watch.editionSize}
            </span>
          </div>

          <span className="font-mono text-xs tracking-[0.22em] text-[#C9A96E] uppercase">
            REF. {watch.referenceCode} // {watch.category}
          </span>

          <h1 className="mt-2 font-sans text-4xl font-bold tracking-tight text-white sm:text-5xl">
            {watch.name}
          </h1>

          <p className="mt-1 font-serif text-xl text-[#E2C48E] italic sm:text-2xl">
            {watch.tagline}
          </p>

          <div className="mt-5 font-mono text-2xl font-medium tracking-tight text-white">
            {formatPrice(watch.basePriceUsd)}
          </div>

          <p className="mt-5 text-sm leading-relaxed text-slate-400 sm:text-[15px]">
            {watch.description}
          </p>

          {/* 3 Key Highlight Metrics */}
          <div className="mt-7 grid w-full grid-cols-1 gap-4 border-y border-white/10 py-5 sm:grid-cols-3">
            <div>
              <span className="block font-mono text-[9px] tracking-[0.2em] text-slate-500 uppercase">
                CALIBER
              </span>
              <span className="mt-1 block font-mono text-xs text-slate-100">
                {watch.specs[0].value}
              </span>
            </div>
            <div>
              <span className="block font-mono text-[9px] tracking-[0.2em] text-slate-500 uppercase">
                POWER RESERVE
              </span>
              <span className="mt-1 block font-mono text-xs text-slate-100">
                {watch.specs[1].value}
              </span>
            </div>
            <div>
              <span className="block font-mono text-[9px] tracking-[0.2em] text-slate-500 uppercase">
                CASE MATERIAL
              </span>
              <span className="mt-1 block font-mono text-xs text-slate-100">
                {watch.specs[2].value}
              </span>
            </div>
          </div>

          {/* Working Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.985 }}
              onClick={() => setReserveOpen(true)}
              className="group inline-flex cursor-pointer items-center gap-3 rounded-full border border-[#C9A96E]/60 bg-[#090D16]/90 px-6 py-3 font-mono text-[11px] font-medium tracking-[0.2em] text-white uppercase shadow-[0_0_20px_rgba(201,169,110,0.14)] transition-all hover:border-[#E2C48E] hover:bg-[#C9A96E]/10 hover:shadow-[0_0_32px_rgba(201,169,110,0.3)]"
            >
              <span>RESERVE TIMEPIECE</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#E2C48E] transition-transform group-hover:translate-x-1" />
            </motion.button>

            <button
              type="button"
              onClick={() => setDatasheetOpen(true)}
              className="group inline-flex cursor-pointer items-center gap-2 border-b border-transparent py-1.5 font-mono text-[11px] tracking-[0.2em] text-slate-400 uppercase transition-all hover:border-[#C9A96E]/60 hover:text-[#E2C48E]"
            >
              <FileText className="h-3.5 w-3.5 text-slate-500 transition-colors group-hover:text-[#C9A96E]" />
              <span>CALIBER DATASHEET</span>
            </button>
          </div>
        </motion.div>
      </section>

      {/* Full Technical Specifications Section */}
      <section
        aria-labelledby="full-specs-heading"
        className="mt-16 border-t border-white/10 pt-12"
      >
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="font-mono text-[10px] tracking-[0.22em] text-[#C9A96E] uppercase">
              HOROLOGICAL ARCHITECTURE // {watch.referenceCode}
            </span>
            <h2
              id="full-specs-heading"
              className="mt-2 font-sans text-2xl font-semibold text-white sm:text-3xl"
            >
              Full Technical{' '}
              <span className="font-serif font-normal text-[#E2C48E] italic">
                Specifications
              </span>
            </h2>
          </div>

          <Link
            to="/timepieces"
            className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-slate-400 uppercase transition-colors hover:text-[#E2C48E]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>ALL TIMEPIECES</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-2">
          {fullSpecRows.map((row) => (
            <div
              key={row.label}
              className="flex flex-col justify-between bg-[#080C13] px-6 py-4 sm:flex-row sm:items-center sm:gap-6"
            >
              <span className="font-mono text-[10px] tracking-[0.2em] text-slate-500 uppercase">
                {row.label}
              </span>
              <span className="mt-1 font-mono text-xs text-slate-100 sm:mt-0 sm:text-right">
                {row.value}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Modals Pre-selected with this Timepiece */}
      <DatasheetModal
        isOpen={datasheetOpen}
        onClose={() => setDatasheetOpen(false)}
        watch={watch}
        onReserveCaliber={() => setReserveOpen(true)}
      />

      <ReserveModal
        isOpen={reserveOpen}
        onClose={() => setReserveOpen(false)}
        activeWatch={watch}
      />
    </main>
  );
}
