import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Cpu, FileText } from 'lucide-react';
import { DatasheetModal } from '../components/DatasheetModal';
import { PageHeader } from '../components/PageHeader';
import { ReserveModal } from '../components/ReserveModal';
import { HERO_WATCHES, type WatchId } from '../data/watches';

interface CaliberHotspot {
  id: string;
  label: string;
  x: string;
  y: string;
  spec: string;
  detail: string;
}

const CALIBER_HOTSPOTS: Partial<Record<WatchId, CaliberHotspot[]>> = {
  'chrono-zero': [
    {
      id: 'cage',
      label: 'Flying Tourbillon Cage',
      x: '50%',
      y: '68%',
      spec: '0.42g Grade 5 Titanium · 60s Rotation',
      detail:
        'Cantilevered 60-second carriage suspended without an upper bridge, regulated across 6 positions.',
    },
    {
      id: 'barrels',
      label: 'Dual Mainspring Barrels',
      x: '56%',
      y: '28%',
      spec: '120 Hours Reserve · Series Coupled',
      detail:
        'Coaxial twin barrels deliver constant torque amplitude across five consecutive days.',
    },
    {
      id: 'bridges',
      label: 'Titanium Bridges',
      x: '28%',
      y: '48%',
      spec: '5-Axis Milled Ti-6Al-4V · Hand Anglage',
      detail:
        'Micro-blasted structural bridges chamfered by hand with gentian wood and diamond paste.',
    },
  ],
  'eclipse-tourbillon': [
    {
      id: 'cage',
      label: 'Orbital Tourbillon Cage',
      x: '50%',
      y: '67%',
      spec: 'Sapphire-Suspended · 21,600 vph',
      detail:
        'Low-mass orbital flying tourbillon rotating beneath an arched anti-reflective sapphire bridge.',
    },
    {
      id: 'barrels',
      label: 'High-Torque Barrel',
      x: '55%',
      y: '29%',
      spec: '96 Hours Autonomy · Ceramic Bearing',
      detail:
        'Single oversized mainspring barrel optimized for carbon-chassis weight reduction (39g head).',
    },
    {
      id: 'bridges',
      label: 'Carbon-Titanium Bridges',
      x: '29%',
      y: '47%',
      spec: 'Forged Carbon Lattice · 29 Jewels',
      detail:
        'High-modulus forged carbon composite skeleton frame damping high-G mechanical shock.',
    },
  ],
  nocturne: [
    {
      id: 'cage',
      label: '5 Hz Silicon Escapement',
      x: '50%',
      y: '66%',
      spec: '36,000 vph · 1/10th Sec Resolution',
      detail:
        'Anti-magnetic silicon pallet fork and escape wheel oscillating at 10 beats per second.',
    },
    {
      id: 'barrels',
      label: 'Triple Series Barrels',
      x: '57%',
      y: '28%',
      spec: '144 Hours Reserve · 6-Day Autonomy',
      detail:
        'Three synchronized mainspring barrels sustaining high-frequency chronograph engagement.',
    },
    {
      id: 'bridges',
      label: 'Ruthenium Bridges',
      x: '28%',
      y: '49%',
      spec: 'Galvanic Anthracite · 418 Components',
      detail:
        'Dark ruthenium-treated mainplate bridges finished with diamond-cut specular chamfers.',
    },
  ],
};

export function CalibersPage() {
  const [selectedId, setSelectedId] = useState<WatchId>('chrono-zero');
  const [activeHotspotId, setActiveHotspotId] = useState<string>('cage');
  const [datasheetOpen, setDatasheetOpen] = useState(false);
  const [reserveOpen, setReserveOpen] = useState(false);

  const selectedWatch =
    HERO_WATCHES.find((w) => w.id === selectedId) ?? HERO_WATCHES[0];
  const hotspots =
    CALIBER_HOTSPOTS[selectedWatch.id] ?? CALIBER_HOTSPOTS['chrono-zero'] ?? [];
  const activeHotspot =
    hotspots.find((h) => h.id === activeHotspotId) ?? hotspots[0];

  const breakdownRows = [
    { label: 'CALIBER', value: selectedWatch.technicalSpecs.caliber },
    { label: 'FREQUENCY', value: selectedWatch.technicalSpecs.frequency },
    { label: 'POWER RESERVE', value: selectedWatch.technicalSpecs.powerReserve },
    { label: 'JEWELS', value: selectedWatch.technicalSpecs.jewels },
    { label: 'COMPONENTS', value: selectedWatch.technicalSpecs.components },
    { label: 'FINISHING', value: selectedWatch.technicalSpecs.bridges },
    { label: 'CHRONOMETRY', value: selectedWatch.technicalSpecs.tolerance },
  ];

  return (
    <main className="mx-auto w-full max-w-[1600px] flex-1 px-6 py-12 md:px-12 md:py-16">
      <PageHeader
        eyebrow="IN-HOUSE MOVEMENTS // SWISS ENGINEERING"
        titleSans="Mechanical"
        titleSerif="architecture."
        subtitle="Three proprietary Geneva movements designed, five-axis milled, and hand-regulated to observatory tolerances."
      />

      {/* Interactive Caliber Selector Tabs */}
      <div
        role="tablist"
        aria-label="Select Kronos Caliber"
        className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 border-b border-white/10 pb-3"
      >
        {HERO_WATCHES.map((watch) => {
          const isActive = watch.id === selectedId;
          const shortTitle = watch.specs[0].value;
          return (
            <button
              key={watch.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => {
                setSelectedId(watch.id);
                setActiveHotspotId('cage');
              }}
              className={`relative cursor-pointer pb-2 font-mono text-xs tracking-[0.16em] uppercase transition-colors ${
                isActive ? 'text-white' : 'text-slate-500 hover:text-slate-200'
              }`}
            >
              <span>{shortTitle}</span>
              {isActive && (
                <motion.span
                  layoutId="caliberTabUnderline"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  className="absolute right-0 -bottom-[13px] left-0 h-[1.5px] bg-gradient-to-r from-[#E2C48E] to-[#C9A96E] shadow-[0_0_12px_rgba(201,169,110,0.65)]"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Split Spec & Blueprint View */}
      <section className="mt-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
        {/* Left: Dark-Studio Blueprint Stage with Concentric Rings & Clickable Hotspots */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative flex min-h-[440px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#070A11] p-6 sm:min-h-[540px]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at center, rgba(201, 169, 110, 0.10) 0%, rgba(59, 130, 246, 0.08) 48%, transparent 72%)',
            }}
          />

          {/* Concentric Technical Rings & Crosshair Lines */}
          <svg
            viewBox="0 0 500 500"
            className="pointer-events-none absolute h-[340px] w-[340px] sm:h-[440px] sm:w-[440px]"
            fill="none"
            aria-hidden="true"
          >
            <circle
              cx="250"
              cy="250"
              r="225"
              stroke="rgba(255,255,255,0.07)"
              strokeWidth="1"
              strokeDasharray="3 8"
            />
            <circle
              cx="250"
              cy="250"
              r="182"
              stroke="rgba(201,169,110,0.16)"
              strokeWidth="0.75"
            />
            <line
              x1="250"
              y1="6"
              x2="250"
              y2="42"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="0.75"
            />
            <line
              x1="250"
              y1="458"
              x2="250"
              y2="494"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="0.75"
            />
            <line
              x1="6"
              y1="250"
              x2="42"
              y2="250"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="0.75"
            />
            <line
              x1="458"
              y1="250"
              x2="494"
              y2="250"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="0.75"
            />
          </svg>

          <span className="absolute top-5 left-5 z-20 font-mono text-[10px] tracking-[0.2em] text-[#C9A96E] uppercase">
            BLUEPRINT // {selectedWatch.referenceCode}
          </span>

          {/* Interactive Watch + Clickable Hotspot Nodes */}
          <div className="relative z-10 flex h-72 w-72 items-center justify-center sm:h-96 sm:w-96">
            <img
              src={selectedWatch.heroImage}
              alt={selectedWatch.technicalSpecs.caliber}
              style={{ filter: selectedWatch.visualPreset.filter }}
              className="h-full w-full select-none object-contain transition-[filter] duration-500"
            />

            {hotspots.map((spot) => {
              const isSelected = activeHotspot?.id === spot.id;
              return (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => setActiveHotspotId(spot.id)}
                  style={{ left: spot.x, top: spot.y }}
                  aria-label={`Inspect ${spot.label}`}
                  className="group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer focus:outline-none"
                >
                  <span
                    className={`relative flex h-6 w-6 items-center justify-center rounded-full border transition-all duration-300 ${
                      isSelected
                        ? 'scale-110 border-[#E2C48E] bg-[#C9A96E]/30 shadow-[0_0_18px_rgba(201,169,110,0.85)]'
                        : 'border-white/40 bg-[#05070B]/80 hover:border-[#C9A96E]'
                    }`}
                  >
                    <span className="h-2 w-2 rounded-full bg-[#E2C48E]" />
                  </span>
                </button>
              );
            })}
          </div>

          {/* Hotspot Quick-Select Pills + Active Technical Tooltip */}
          <div className="relative z-20 mt-4 w-full max-w-md space-y-3">
            <div className="flex flex-wrap justify-center gap-2">
              {hotspots.map((spot) => {
                const isSelected = activeHotspot?.id === spot.id;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setActiveHotspotId(spot.id)}
                    className={`cursor-pointer rounded-full border px-3 py-1 font-mono text-[10px] tracking-[0.12em] uppercase transition-colors ${
                      isSelected
                        ? 'border-[#C9A96E] bg-[#C9A96E]/15 text-[#E2C48E]'
                        : 'border-white/10 bg-[#05070B]/70 text-slate-400 hover:border-white/25 hover:text-white'
                    }`}
                  >
                    {spot.label}
                  </button>
                );
              })}
            </div>

            {activeHotspot && (
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${selectedWatch.id}-${activeHotspot.id}`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                  className="rounded-xl border border-[#C9A96E]/30 bg-[#05070B]/90 px-4 py-3 backdrop-blur-md"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[10px] tracking-[0.18em] text-[#E2C48E] uppercase">
                      {activeHotspot.label}
                    </span>
                    <span className="font-mono text-[9px] tracking-[0.14em] text-slate-400">
                      {activeHotspot.spec}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                    {activeHotspot.detail}
                  </p>
                </motion.div>
              </AnimatePresence>
            )}
          </div>
        </motion.div>

        {/* Right: Detailed Engineering Breakdown */}
        <motion.div
          key={selectedWatch.id}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="flex flex-col"
        >
          <div className="mb-3 flex items-center gap-2 font-mono text-[11px] tracking-[0.22em] text-[#C9A96E] uppercase">
            <Cpu className="h-3.5 w-3.5" />
            <span>MOUNTED IN {selectedWatch.name.toUpperCase()}</span>
          </div>

          <h2 className="font-sans text-3xl font-bold text-white">
            {selectedWatch.technicalSpecs.caliber}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
            {selectedWatch.technicalSpecs.architecture}.{' '}
            {selectedWatch.technicalSpecs.balance}.
          </p>

          <div className="mt-7 divide-y divide-white/10 overflow-hidden rounded-2xl border border-white/10 bg-[#080B12]/70">
            {breakdownRows.map((row) => (
              <div
                key={row.label}
                className="flex flex-col justify-between gap-1 px-5 py-3.5 sm:flex-row sm:items-center sm:gap-6"
              >
                <span className="font-mono text-[10px] tracking-[0.2em] text-slate-500 uppercase">
                  {row.label}
                </span>
                <span className="font-mono text-xs text-slate-100 sm:text-right">
                  {row.value}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-5">
            <Link
              to={`/timepieces/${selectedWatch.id}`}
              className="group inline-flex items-center gap-3 rounded-full border border-[#C9A96E]/60 bg-[#090D16]/90 px-6 py-3 font-mono text-[11px] font-medium tracking-[0.18em] text-white uppercase shadow-[0_0_20px_rgba(201,169,110,0.14)] transition-all hover:border-[#E2C48E] hover:bg-[#C9A96E]/10 hover:shadow-[0_0_30px_rgba(201,169,110,0.28)]"
            >
              <span>INSPECT {selectedWatch.name.toUpperCase()}</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#E2C48E] transition-transform group-hover:translate-x-1" />
            </Link>

            <button
              type="button"
              onClick={() => setDatasheetOpen(true)}
              className="group inline-flex cursor-pointer items-center gap-2 border-b border-transparent py-1.5 font-mono text-[11px] tracking-[0.2em] text-slate-400 uppercase transition-all hover:border-[#C9A96E]/60 hover:text-[#E2C48E]"
            >
              <FileText className="h-3.5 w-3.5 text-slate-500 group-hover:text-[#C9A96E]" />
              <span>DOWNLOAD SPEC DOSSIER</span>
            </button>
          </div>
        </motion.div>
      </section>

      <DatasheetModal
        isOpen={datasheetOpen}
        onClose={() => setDatasheetOpen(false)}
        watch={selectedWatch}
        onReserveCaliber={() => setReserveOpen(true)}
      />

      <ReserveModal
        isOpen={reserveOpen}
        onClose={() => setReserveOpen(false)}
        activeWatch={selectedWatch}
      />
    </main>
  );
}
