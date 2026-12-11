import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronRight, FileText } from 'lucide-react';
import { WatchShowcase } from '../components/WatchShowcase';
import { TelemetryBar } from '../components/TelemetryBar';
import { DatasheetModal } from '../components/DatasheetModal';
import { ReserveModal } from '../components/ReserveModal';
import { ScrollProgress } from '../components/home/ScrollProgress';
import { SectionIndicator } from '../components/home/SectionIndicator';
import { CollectionCarouselSection } from '../components/home/CollectionCarouselSection';
import { CaliberParallaxSection } from '../components/home/CaliberParallaxSection';
import { CraftsmanshipMetricsSection } from '../components/home/CraftsmanshipMetricsSection';
import { ConciergeBannerSection } from '../components/home/ConciergeBannerSection';
import { HERO_WATCHES, type WatchId } from '../data/watches';

export function HomePage() {
  const [activeTab, setActiveTab] = useState<WatchId>('chrono-zero');
  const [datasheetOpen, setDatasheetOpen] = useState(false);
  const [reserveOpen, setReserveOpen] = useState(false);

  const activeWatch =
    HERO_WATCHES.find((item) => item.id === activeTab) ?? HERO_WATCHES[0];

  return (
    <div className="relative w-full bg-[#05070B] text-white">
      {/* Top 1px Champagne Gold Scroll Progress Line */}
      <ScrollProgress />

      {/* Right-Side Floating Section Indicator (01 - 05) */}
      <SectionIndicator />

      {/* Section 01 — Asymmetric Aerospace Hero */}
      <section
        id="section-01"
        className="relative flex min-h-[calc(100vh-73px)] w-full flex-col justify-between bg-[#05070B]"
      >
        {/* Background Atmosphere Layer */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div
            className="aerospace-grid absolute inset-y-0 right-0 w-full opacity-90 lg:w-[62%]"
            style={{
              maskImage:
                'radial-gradient(ellipse 75% 75% at 62% 50%, black 20%, transparent 82%)',
              WebkitMaskImage:
                'radial-gradient(ellipse 75% 75% at 62% 50%, black 20%, transparent 82%)',
            }}
          />
          <div
            className="aerospace-subgrid absolute inset-y-0 right-0 w-full opacity-60 lg:w-[58%]"
            style={{
              maskImage:
                'radial-gradient(ellipse 55% 55% at 62% 50%, black 15%, transparent 75%)',
              WebkitMaskImage:
                'radial-gradient(ellipse 55% 55% at 62% 50%, black 15%, transparent 75%)',
            }}
          />

          <div
            className="absolute -left-32 top-1/4 h-[520px] w-[520px] rounded-full"
            style={{
              background:
                'radial-gradient(circle at center, rgba(201, 169, 110, 0.06) 0%, transparent 70%)',
            }}
          />
          <div
            className="absolute right-12 top-16 h-[560px] w-[560px] rounded-full"
            style={{
              background:
                'radial-gradient(circle at center, rgba(59, 130, 246, 0.08) 0%, transparent 68%)',
            }}
          />
          <div
            className="absolute right-[10%] top-[22%] h-[500px] w-[500px] rounded-full"
            style={{
              background:
                'radial-gradient(circle at center, rgba(201, 169, 110, 0.10) 0%, transparent 65%)',
            }}
          />
        </div>

        {/* Main Asymmetric Hero Split (45% Left / 55% Right) */}
        <main className="relative z-20 mx-auto flex w-full max-w-[1600px] flex-1 items-center px-6 py-8 md:px-12 lg:py-4">
          <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-[45fr_55fr] lg:gap-8">
            {/* Left Column (~45% width) */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-start"
            >
              {/* Eyebrow with pulsing dot */}
              <div className="mb-5 flex items-center gap-3">
                <span className="relative flex h-2 w-2 items-center justify-center">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#C9A96E] opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#C9A96E] shadow-[0_0_8px_rgba(201,169,110,0.9)]" />
                </span>
                <span className="font-mono text-[11px] tracking-[0.2em] text-[#C9A96E] uppercase sm:text-xs">
                  HAUTE HORLOGERIE REGISTRY // SWISS CALIBERS
                </span>
              </div>

              {/* Mixed Typography Headline */}
              <h1 className="mb-5 tracking-tight">
                <span className="block font-sans text-4xl leading-[1.08] font-bold text-white sm:text-5xl xl:text-6xl">
                  Precision beyond
                </span>
                <span className="block bg-gradient-to-r from-[#E2C48E] via-[#D8B87E] to-[#C9A96E] bg-clip-text pr-2 font-serif text-4xl leading-[1.12] font-normal text-transparent italic sm:text-5xl xl:text-6xl">
                  time itself.
                </span>
              </h1>

              {/* Refined Subtitle */}
              <p className="mb-7 max-w-lg font-sans text-sm leading-relaxed text-slate-400 sm:text-[15px]">
                Our watchmaking begins where conventional mechanics end. We
                hand-assemble skeletonized tourbillon timepieces engineered for
                generational endurance.
              </p>

              {/* Interactive Model Switcher Tabs */}
              <div
                role="tablist"
                aria-label="Select Kronos Timepiece Model"
                className="mb-4 flex flex-wrap items-center gap-x-5 gap-y-2.5 border-b border-white/10 pb-3 sm:flex-nowrap xl:gap-x-7"
              >
                {HERO_WATCHES.map((model) => {
                  const isActive = model.id === activeTab;
                  return (
                    <button
                      key={model.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveTab(model.id)}
                      className={`group relative flex cursor-pointer items-center gap-1.5 pb-1 font-mono text-[11px] tracking-[0.14em] whitespace-nowrap transition-colors duration-300 ${
                        isActive
                          ? 'text-white'
                          : 'text-slate-500 hover:text-white'
                      }`}
                    >
                      <ChevronRight
                        className={`h-3.5 w-3.5 transition-all duration-300 ${
                          isActive
                            ? 'translate-x-0 text-[#C9A96E] opacity-100'
                            : '-translate-x-1 text-[#C9A96E]/50 opacity-0 group-hover:translate-x-0 group-hover:opacity-60'
                        }`}
                      />
                      <span>{model.tabLabel}</span>

                      {isActive && (
                        <motion.span
                          layoutId="activeModelUnderline"
                          transition={{
                            type: 'spring',
                            stiffness: 380,
                            damping: 32,
                          }}
                          className="absolute right-0 -bottom-[13px] left-0 h-[1.5px] bg-gradient-to-r from-[#E2C48E] to-[#C9A96E] shadow-[0_0_12px_rgba(201,169,110,0.65)]"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Dynamic Model Description */}
              <div className="mb-7 min-h-[3.25rem] max-w-lg">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={activeWatch.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.25, ease: 'easeOut' }}
                    className="font-sans text-[13px] leading-relaxed text-slate-300 sm:text-sm"
                  >
                    {activeWatch.description}
                  </motion.p>
                </AnimatePresence>
              </div>

              {/* Primary & Secondary Action Row */}
              <div className="flex flex-wrap items-center gap-5 sm:gap-7">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.025 }}
                  whileTap={{ scale: 0.985 }}
                  onClick={() => setReserveOpen(true)}
                  className="group relative inline-flex cursor-pointer items-center gap-3 rounded-full border border-[#C9A96E]/55 bg-[#090D16]/90 px-6 py-3 font-mono text-[11px] font-medium tracking-[0.2em] text-white uppercase shadow-[0_0_20px_rgba(201,169,110,0.14)] transition-all duration-300 hover:border-[#E2C48E] hover:bg-[#C9A96E]/10 hover:shadow-[0_0_34px_rgba(201,169,110,0.32)]"
                >
                  <span>RESERVE TIMEPIECE</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#E2C48E] transition-transform duration-300 group-hover:translate-x-1" />
                </motion.button>

                <button
                  type="button"
                  onClick={() => setDatasheetOpen(true)}
                  className="group inline-flex cursor-pointer items-center gap-2 border-b border-transparent py-1.5 font-mono text-[11px] tracking-[0.2em] text-slate-400 uppercase transition-all duration-300 hover:border-[#C9A96E]/60 hover:text-[#E2C48E]"
                >
                  <FileText className="h-3.5 w-3.5 text-slate-500 transition-colors group-hover:text-[#C9A96E]" />
                  <span>CALIBER DATASHEET</span>
                </button>
              </div>
            </motion.div>

            {/* Right Column (~55% width) */}
            <div className="relative flex items-center justify-center lg:h-full">
              <WatchShowcase activeModel={activeWatch} />
            </div>
          </div>
        </main>

        {/* Bottom Telemetry / Spec Bar (Anchored cleanly at bottom of Hero) */}
        <TelemetryBar activeModel={activeWatch} />
      </section>

      {/* Section 02 — Horizontal Sliding Watch Showcase */}
      <CollectionCarouselSection />

      {/* Section 03 — Scroll-Parallax Caliber & Engineering Showcase */}
      <CaliberParallaxSection />

      {/* Section 04 — Craftsmanship & Atelier Metrics Band */}
      <CraftsmanshipMetricsSection />

      {/* Section 05 — Private Viewing Concierge Banner */}
      <ConciergeBannerSection />

      {/* Interactive Technical & Reservation Modals */}
      <DatasheetModal
        isOpen={datasheetOpen}
        onClose={() => setDatasheetOpen(false)}
        watch={activeWatch}
        onReserveCaliber={() => setReserveOpen(true)}
      />

      <ReserveModal
        isOpen={reserveOpen}
        onClose={() => setReserveOpen(false)}
        activeWatch={activeWatch}
      />
    </div>
  );
}
