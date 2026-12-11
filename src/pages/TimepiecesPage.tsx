import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, RotateCcw, SlidersHorizontal } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { useCurrency } from '../context/CurrencyContext';
import {
  FALLBACK_WATCH_IMAGE,
  MATERIAL_FILTERS,
  WATCHES,
  WATCH_CATEGORIES,
} from '../data/watches';

type CategoryOption = (typeof WATCH_CATEGORIES)[number];
type MaterialOption = (typeof MATERIAL_FILTERS)[number];
type SortOption = 'featured' | 'price-asc' | 'price-desc';

function formatCount(n: number): string {
  return n < 10 ? `0${n}` : `${n}`;
}

export function TimepiecesPage() {
  const { formatPrice } = useCurrency();
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryOption>('ALL');
  const [selectedMaterial, setSelectedMaterial] =
    useState<MaterialOption>('ALL MATERIALS');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const filteredWatches = useMemo(() => {
    const matches = WATCHES.filter((watch) => {
      const catMatch =
        selectedCategory === 'ALL' ||
        watch.category.toUpperCase() === selectedCategory;
      const matMatch =
        selectedMaterial === 'ALL MATERIALS' ||
        watch.materialFilter.toUpperCase() === selectedMaterial;
      return catMatch && matMatch;
    });

    if (sortBy === 'price-asc') {
      return [...matches].sort((a, b) => a.basePriceUsd - b.basePriceUsd);
    }
    if (sortBy === 'price-desc') {
      return [...matches].sort((a, b) => b.basePriceUsd - a.basePriceUsd);
    }
    return matches;
  }, [selectedCategory, selectedMaterial, sortBy]);

  const resetFilters = () => {
    setSelectedCategory('ALL');
    setSelectedMaterial('ALL MATERIALS');
    setSortBy('featured');
  };

  return (
    <main className="mx-auto w-full max-w-[1600px] flex-1 px-6 py-12 md:px-12 md:py-16">
      <PageHeader
        eyebrow="HAUTE HORLOGERIE // 2026 COLLECTION"
        titleSans="Masterpieces of"
        titleSerif="mechanical art."
        subtitle="Six hand-assembled Geneva references uniting Grade 5 titanium, forged carbon, and sintered ceramic."
      />

      {/* Interactive Filter & Sort Bar */}
      <section
        aria-label="Filter and sort timepieces"
        className="mt-8 flex flex-col gap-5 border-b border-white/10 pb-6"
      >
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {WATCH_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`cursor-pointer rounded-full border px-4 py-1.5 font-mono text-[10px] tracking-[0.18em] uppercase transition-all duration-200 ${
                    isActive
                      ? 'border-[#C9A96E] bg-[#C9A96E]/12 text-white shadow-[0_0_16px_rgba(201,169,110,0.18)]'
                      : 'border-white/10 bg-[#0B0F17]/60 text-slate-400 hover:border-white/25 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Sort Dropdown + Live Monospace Counter */}
          <div className="flex flex-wrap items-center justify-between gap-4 lg:justify-end">
            <span className="font-mono text-[10px] tracking-[0.2em] text-slate-400 uppercase">
              SHOWING {formatCount(filteredWatches.length)} /{' '}
              {formatCount(WATCHES.length)} TIMEPIECES
            </span>

            <div className="flex items-center gap-2 rounded-full border border-white/10 bg-[#0B0F17]/80 px-3.5 py-1.5">
              <SlidersHorizontal className="h-3 w-3 text-[#C9A96E]" />
              <label htmlFor="catalog-sort" className="sr-only">
                Sort timepieces
              </label>
              <select
                id="catalog-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="cursor-pointer bg-transparent font-mono text-[10px] tracking-[0.14em] text-slate-200 uppercase focus:outline-none"
              >
                <option value="featured" className="bg-[#0B0F17]">
                  Featured
                </option>
                <option value="price-asc" className="bg-[#0B0F17]">
                  Price: Low to High
                </option>
                <option value="price-desc" className="bg-[#0B0F17]">
                  Price: High to Low
                </option>
              </select>
            </div>
          </div>
        </div>

        {/* Case Material Filter Pills */}
        <div className="flex flex-wrap items-center gap-2">
          {MATERIAL_FILTERS.map((material) => {
            const isActive = selectedMaterial === material;
            return (
              <button
                key={material}
                type="button"
                onClick={() => setSelectedMaterial(material)}
                className={`cursor-pointer rounded-full border px-3.5 py-1 font-mono text-[10px] tracking-[0.16em] uppercase transition-all duration-200 ${
                  isActive
                    ? 'border-[#C9A96E]/80 bg-[#C9A96E]/10 text-[#E2C48E]'
                    : 'border-white/[0.07] bg-transparent text-slate-500 hover:border-white/20 hover:text-slate-200'
                }`}
              >
                {material}
              </button>
            );
          })}
        </div>
      </section>

      {/* Timepiece Grid */}
      {filteredWatches.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-12 flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-[#0B0F17]/60 px-6 py-16 text-center"
        >
          <p className="font-mono text-xs tracking-[0.2em] text-[#C9A96E] uppercase">
            NO TIMEPIECES MATCH ACTIVE FILTERS
          </p>
          <p className="mt-2 max-w-md text-sm text-slate-400">
            Adjust the complication category or case material filter to view all
            available Geneva references.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#C9A96E]/55 bg-[#C9A96E]/10 px-5 py-2 font-mono text-[10px] tracking-[0.18em] text-[#E2C48E] uppercase transition-colors hover:bg-[#C9A96E]/20 hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset Filters</span>
          </button>
        </motion.div>
      ) : (
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredWatches.map((watch) => (
              <motion.div
                key={watch.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              >
                <Link
                  to={`/timepieces/${watch.id}`}
                  className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#0B0F17]/70 transition-all duration-300 hover:border-[#C9A96E]/50 hover:shadow-[0_20px_60px_rgba(0,0,0,0.6)]"
                >
                  {/* Top: Dark Studio Visual Container */}
                  <div className="relative flex h-72 items-center justify-center overflow-hidden border-b border-white/[0.07] bg-[#05070B]">
                    {/* Subtle radial gold glow on hover */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                      style={{
                        background: `radial-gradient(circle at center, ${watch.visualPreset.accentGlow} 0%, transparent 68%)`,
                      }}
                    />

                    {/* Subtle hairline circular target */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute h-52 w-52 rounded-full border border-white/[0.05] transition-transform duration-700 group-hover:scale-105 group-hover:border-[#C9A96E]/20"
                    />

                    {/* Top-left Edition Size Badge */}
                    <span className="absolute top-4 left-4 z-10 rounded-sm border border-white/10 bg-[#070A11]/85 px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] text-slate-300 backdrop-blur-sm">
                      {watch.editionSize}
                    </span>

                    {/* Top-right Category Tag */}
                    <span className="absolute top-4 right-4 z-10 font-mono text-[10px] tracking-[0.16em] text-[#C9A96E]/80 uppercase">
                      {watch.category}
                    </span>

                    <img
                      src={watch.image}
                      alt={watch.name}
                      onError={(e) => {
                        e.currentTarget.src = FALLBACK_WATCH_IMAGE;
                      }}
                      style={{
                        filter: watch.visualPreset.filter,
                        transform: `scale(${watch.visualPreset.scale}) rotate(${watch.visualPreset.rotate}deg)`,
                      }}
                      className="relative z-10 h-56 w-56 rounded-xl object-cover shadow-[0_18px_45px_rgba(0,0,0,0.75)] transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </div>

                  {/* Bottom Content */}
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[10px] tracking-[0.22em] text-[#C9A96E] uppercase">
                          REF. {watch.referenceCode}
                        </span>
                        <span className="font-mono text-[10px] tracking-[0.14em] text-slate-500 uppercase">
                          {watch.materialFilter}
                        </span>
                      </div>

                      <h2 className="mt-2 font-sans text-xl font-semibold tracking-tight text-white transition-colors group-hover:text-[#E2C48E]">
                        {watch.name}
                      </h2>

                      <p className="mt-1 font-mono text-[11px] text-slate-400">
                        {watch.technicalSpecs.caliber}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                      <span className="font-mono text-sm font-medium text-[#E2C48E]">
                        {formatPrice(watch.basePriceUsd)}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.18em] text-slate-300 uppercase transition-colors group-hover:text-white">
                        <span>INSPECT</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#C9A96E] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </main>
  );
}
