import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, type PanInfo } from 'framer-motion';
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { useCurrency } from '../../context/CurrencyContext';
import { FALLBACK_WATCH_IMAGE, WATCHES } from '../../data/watches';

const CARD_GAP = 24;

export function CollectionCarouselSection() {
  const { formatPrice } = useCurrency();
  const navigate = useNavigate();
  const viewportRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const [containerWidth, setContainerWidth] = useState(1200);
  const [cardsPerView, setCardsPerView] = useState(3);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const updateSizing = () => {
      const w = viewportRef.current?.clientWidth ?? window.innerWidth;
      setContainerWidth(w);
      if (window.innerWidth < 768) {
        setCardsPerView(1);
      } else if (window.innerWidth < 1100) {
        setCardsPerView(2);
      } else {
        setCardsPerView(3);
      }
    };

    updateSizing();
    const observer = new ResizeObserver(updateSizing);
    if (viewportRef.current) observer.observe(viewportRef.current);
    window.addEventListener('resize', updateSizing);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateSizing);
    };
  }, []);

  const maxIndex = Math.max(0, WATCHES.length - cardsPerView);

  useEffect(() => {
    setActiveIndex((prev) => Math.min(prev, maxIndex));
  }, [maxIndex]);

  const cardWidth = Math.max(
    260,
    (containerWidth - CARD_GAP * (cardsPerView - 1)) / cardsPerView
  );
  const step = cardWidth + CARD_GAP;
  const xOffset = -activeIndex * step;

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    const threshold = cardWidth * 0.2;
    if (info.offset.x < -threshold || info.velocity.x < -300) {
      setActiveIndex((prev) => Math.min(maxIndex, prev + 1));
    } else if (info.offset.x > threshold || info.velocity.x > 300) {
      setActiveIndex((prev) => Math.max(0, prev - 1));
    }
    window.setTimeout(() => {
      draggingRef.current = false;
    }, 60);
  };

  return (
    <section
      id="section-02"
      className="relative scroll-mt-20 border-t border-white/10 bg-[#05070B] py-20 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1600px] px-6 md:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end"
        >
          <div>
            <div className="mb-3 flex items-center gap-2.5 font-mono text-[11px] tracking-[0.22em] text-[#C9A96E] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[#C9A96E] shadow-[0_0_8px_rgba(201,169,110,0.9)]" />
              <span>02 // CURATED TIMEPIECES</span>
            </div>
            <h2 className="font-sans text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Icons of{' '}
              <span className="bg-gradient-to-r from-[#E2C48E] to-[#C9A96E] bg-clip-text pr-2 font-serif font-normal text-transparent italic">
                horology.
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            {/* Arrow Controls */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveIndex((prev) => Math.max(0, prev - 1))}
                disabled={activeIndex === 0}
                aria-label="Previous timepiece"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#0B0F17] text-slate-200 transition-all hover:border-[#C9A96E]/60 hover:text-[#E2C48E] disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((prev) => Math.min(maxIndex, prev + 1))
                }
                disabled={activeIndex >= maxIndex}
                aria-label="Next timepiece"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#0B0F17] text-slate-200 transition-all hover:border-[#C9A96E]/60 hover:text-[#E2C48E] disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <Link
              to="/timepieces"
              className="group inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-[#E2C48E] uppercase transition-colors hover:text-white"
            >
              <span>VIEW FULL COLLECTION</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </motion.div>

        {/* Horizontal Sliding Viewport */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          ref={viewportRef}
          className="mt-10 overflow-hidden"
        >
          <motion.div
            drag="x"
            dragConstraints={{ left: -maxIndex * step, right: 0 }}
            dragElastic={0.1}
            onDragStart={() => {
              draggingRef.current = true;
            }}
            onDragEnd={handleDragEnd}
            animate={{ x: xOffset }}
            transition={{ type: 'spring', stiffness: 220, damping: 28 }}
            className="flex cursor-grab active:cursor-grabbing"
            style={{ gap: `${CARD_GAP}px` }}
          >
            {WATCHES.map((watch) => (
              <div
                key={watch.id}
                style={{ width: `${cardWidth}px`, minWidth: `${cardWidth}px` }}
                onClick={() => {
                  if (!draggingRef.current) {
                    navigate(`/timepieces/${watch.id}`);
                  }
                }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    navigate(`/timepieces/${watch.id}`);
                  }
                }}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#0B0F17]/75 transition-all duration-300 hover:border-[#C9A96E]/50 focus:outline-none"
              >
                <div className="relative flex h-72 items-center justify-center overflow-hidden border-b border-white/[0.07] bg-[#05070B]">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    style={{
                      background: `radial-gradient(circle at center, ${watch.visualPreset.accentGlow} 0%, transparent 68%)`,
                    }}
                  />
                  <span className="absolute top-4 left-4 z-10 rounded-sm border border-white/10 bg-[#070A11]/85 px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] text-slate-300">
                    {watch.editionSize}
                  </span>
                  <span className="absolute top-4 right-4 z-10 font-mono text-[10px] tracking-[0.16em] text-[#C9A96E]/80 uppercase">
                    {watch.category}
                  </span>

                  <img
                    src={watch.image}
                    alt={watch.name}
                    draggable={false}
                    onError={(e) => {
                      e.currentTarget.src = FALLBACK_WATCH_IMAGE;
                    }}
                    style={{
                      filter: watch.visualPreset.filter,
                      transform: `scale(${watch.visualPreset.scale}) rotate(${watch.visualPreset.rotate}deg)`,
                    }}
                    className="pointer-events-none h-52 w-52 rounded-xl select-none object-cover shadow-[0_18px_45px_rgba(0,0,0,0.75)] transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] tracking-[0.22em] text-[#C9A96E] uppercase">
                      REF. {watch.referenceCode}
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.14em] text-slate-500 uppercase">
                      {watch.materialFilter}
                    </span>
                  </div>
                  <h3 className="mt-2 font-sans text-xl font-semibold text-white transition-colors group-hover:text-[#E2C48E]">
                    {watch.name}
                  </h3>
                  <p className="mt-1 font-mono text-[11px] text-slate-400">
                    {watch.technicalSpecs.caliber}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                    <span className="font-mono text-sm font-medium text-[#E2C48E]">
                      {formatPrice(watch.basePriceUsd)}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.18em] text-slate-300 uppercase group-hover:text-white">
                      <span>INSPECT</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#C9A96E] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Slide Progress Dots & Drag Hint */}
        <div className="mt-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`Slide ${idx + 1}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 ${
                  activeIndex === idx
                    ? 'w-7 bg-[#C9A96E]'
                    : 'w-2 bg-white/20 hover:bg-white/45'
                }`}
              />
            ))}
          </div>
          <span className="font-mono text-[10px] tracking-[0.2em] text-slate-500 uppercase">
            DRAG OR USE ARROWS · 0{activeIndex + 1} / 0{maxIndex + 1}
          </span>
        </div>
      </div>
    </section>
  );
}
