import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { WATCHES } from '../data/watches';

interface CraftStage {
  step: string;
  title: string;
  subtitle: string;
  description: string;
  metric: string;
  technique: string;
  visualScale: number;
  visualRotate: number;
  visualFilter: string;
}

const STAGES: CraftStage[] = [
  {
    step: '01 // ANGLAGE & BEVELING',
    title: 'Hand-Beveled Bridges & Gentian Wood Polish',
    subtitle: '45° Specular Interior Chamfers',
    description:
      'Every skeletonized bridge is filed, smoothed with progressively finer abrasive stones, and burnished manually with Boxwood and gentian wood pegs coated in diamond paste—producing sharp interior angles unreachable by automated CNC.',
    metric: '45 HOURS PER MOVEMENT',
    technique: 'GENTIAN WOOD + DIAMOND PASTE',
    visualScale: 1.24,
    visualRotate: -4,
    visualFilter: 'brightness(1.04) contrast(1.06)',
  },
  {
    step: '02 // SKELETONIZATION',
    title: 'CNC & Hand-Pierced Openworked Mainplates',
    subtitle: 'Architectural Structural Lattice',
    description:
      'Up to 62% of the raw titanium and brass blank is removed through micro-erosion and hand-sawing, leaving a rigid lattice architecture that suspends the tourbillon and dual barrels in open space.',
    metric: '62% MASS REDUCTION',
    technique: '5-AXIS WIRE EDM + HAND SAWING',
    visualScale: 1.18,
    visualRotate: 4,
    visualFilter: 'brightness(0.98) contrast(1.1) saturate(0.92)',
  },
  {
    step: '03 // FORGED CARBON & GRADE 5 TITANIUM',
    title: 'Aerospace-Grade Case Machining',
    subtitle: 'Ti-6Al-4V & High-Pressure Carbon',
    description:
      'Monocoque bezels and mid-cases are compression-molded from directional carbon fibers at 260°C and mated to five-axis milled Grade 5 titanium lugs sealed to 10 ATM.',
    metric: '100M / 10 ATM SEALING',
    technique: 'Ti-6Al-4V + FORGED COMPOSITE',
    visualScale: 1.05,
    visualRotate: -2,
    visualFilter: 'brightness(0.95) contrast(1.12) saturate(0.88)',
  },
  {
    step: '04 // 500-HOUR CHRONOMETRIC TESTING',
    title: '6-Position Thermal & Shock Validation',
    subtitle: 'Geneva Observatory Standard',
    description:
      'Before final casing, each assembled caliber completes 500 continuous hours across six orientations, thermal chambers from -10°C to +45°C, and 5,000G shock cycles.',
    metric: '-0.8 / +1.4 SEC/DAY',
    technique: '500H OBSERVATORY PROTOCOL',
    visualScale: 1.12,
    visualRotate: 2,
    visualFilter: 'brightness(1.02) contrast(1.08)',
  },
];

export function CraftsmanshipPage() {
  return (
    <main className="mx-auto w-full max-w-[1600px] flex-1 px-6 py-12 md:px-12 md:py-16">
      <PageHeader
        eyebrow="METIERS D'ART // HAND FINISHING"
        titleSans="Obsession in"
        titleSerif="every micron."
        subtitle="Four disciplined Genevan finishing and validation stages separating KRONOS from industrial watchmaking."
      />

      {/* 4-Stage Alternating Editorial Showcase */}
      <div className="mt-14 space-y-16 lg:space-y-24">
        {STAGES.map((stage, index) => {
          const isReversed = index % 2 === 1;
          return (
            <motion.article
              key={stage.step}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 items-center gap-10 border-b border-white/10 pb-16 last:border-b-0 last:pb-0 lg:grid-cols-2 lg:gap-16"
            >
              {/* Visual Column */}
              <div
                className={`relative flex min-h-[300px] items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#070A11] p-8 sm:min-h-[380px] ${
                  isReversed ? 'lg:order-2' : 'lg:order-1'
                }`}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'radial-gradient(circle at center, rgba(201, 169, 110, 0.11) 0%, rgba(59, 130, 246, 0.06) 45%, transparent 72%)',
                  }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute h-64 w-64 rounded-full border border-white/[0.06]"
                />
                <img
                  src={WATCHES[0].heroImage}
                  alt={stage.title}
                  style={{
                    filter: stage.visualFilter,
                    transform: `scale(${stage.visualScale}) rotate(${stage.visualRotate}deg)`,
                  }}
                  className="relative z-10 h-56 w-56 select-none object-contain sm:h-64 sm:w-64"
                />
                <span className="absolute top-4 left-4 z-20 rounded border border-white/10 bg-[#05070B]/85 px-2.5 py-1 font-mono text-[10px] tracking-[0.16em] text-[#E2C48E] uppercase">
                  {stage.metric}
                </span>
                <span className="absolute right-4 bottom-4 z-20 font-mono text-[9px] tracking-[0.2em] text-slate-500 uppercase">
                  {stage.technique}
                </span>
              </div>

              {/* Editorial Copy Column */}
              <div className={isReversed ? 'lg:order-1' : 'lg:order-2'}>
                <div className="mb-4 flex items-center gap-3">
                  <span className="h-[1px] w-8 bg-[#C9A96E]" />
                  <span className="font-mono text-[11px] tracking-[0.22em] text-[#C9A96E] uppercase">
                    {stage.step}
                  </span>
                </div>

                <h2 className="font-sans text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  {stage.title}
                </h2>
                <p className="mt-1.5 font-serif text-lg text-[#E2C48E] italic">
                  {stage.subtitle}
                </p>

                <p className="mt-5 text-sm leading-relaxed text-slate-400 sm:text-[15px]">
                  {stage.description}
                </p>
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* Footer CTA Strip */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55 }}
        className="mt-16 flex flex-wrap items-center justify-between gap-6 rounded-2xl border border-white/10 bg-[#0B0F17]/65 p-8"
      >
        <div>
          <span className="font-mono text-[10px] tracking-[0.22em] text-[#C9A96E] uppercase">
            OBSERVE IN PERSON
          </span>
          <h3 className="mt-1 font-sans text-xl font-semibold text-white">
            Witness hand-finishing at our Geneva Manufacture.
          </h3>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <Link
            to="/atelier"
            className="inline-flex items-center gap-2.5 rounded-full border border-[#C9A96E]/55 bg-[#C9A96E]/10 px-6 py-2.5 font-mono text-[11px] tracking-[0.18em] text-[#E2C48E] uppercase transition-all hover:border-[#E2C48E] hover:bg-[#C9A96E]/20 hover:text-white"
          >
            <span>EXPLORE ATELIER</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link
            to="/timepieces"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 font-mono text-[11px] tracking-[0.18em] text-slate-300 uppercase transition-colors hover:border-white/30 hover:text-white"
          >
            <span>VIEW COLLECTION</span>
          </Link>
        </div>
      </motion.div>
    </main>
  );
}
