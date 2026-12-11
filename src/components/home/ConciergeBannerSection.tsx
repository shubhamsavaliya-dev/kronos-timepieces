import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export function ConciergeBannerSection() {
  return (
    <section
      id="section-05"
      className="relative scroll-mt-20 overflow-hidden border-t border-white/10 bg-[#05070B] py-24 lg:py-32"
    >
      {/* Soft Radial Champagne Gold Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <div
          className="h-[460px] w-[640px] rounded-full"
          style={{
            background:
              'radial-gradient(circle at center, rgba(201, 169, 110, 0.12) 0%, rgba(59, 130, 246, 0.05) 45%, transparent 72%)',
          }}
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 mx-auto flex max-w-3xl flex-col items-center px-6 text-center md:px-12"
      >
        <div className="mb-5 flex items-center gap-2.5 font-mono text-[11px] tracking-[0.22em] text-[#C9A96E] uppercase">
          <span className="h-1.5 w-1.5 rounded-full bg-[#C9A96E] shadow-[0_0_8px_rgba(201,169,110,0.9)]" />
          <span>05 // PRIVATE CONCIERGE SALONS</span>
        </div>

        <h2 className="font-sans text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
          Experience KRONOS{' '}
          <span className="bg-gradient-to-r from-[#E2C48E] to-[#C9A96E] bg-clip-text pr-2 font-serif font-normal text-transparent italic">
            in person.
          </span>
        </h2>

        <p className="mt-5 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-[15px]">
          Schedule a confidential presentation in Geneva, Zurich, Dubai, Tokyo,
          or Mumbai directly with a senior horological specialist.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-5">
          <Link
            to="/concierge"
            className="group inline-flex items-center gap-3 rounded-full border border-[#C9A96E]/60 bg-[#090D16]/90 px-7 py-3.5 font-mono text-[11px] font-medium tracking-[0.2em] text-white uppercase shadow-[0_0_24px_rgba(201,169,110,0.16)] transition-all duration-300 hover:border-[#E2C48E] hover:bg-[#C9A96E]/15 hover:shadow-[0_0_36px_rgba(201,169,110,0.32)]"
          >
            <span>BOOK PRIVATE VIEWING</span>
            <ArrowRight className="h-3.5 w-3.5 text-[#E2C48E] transition-transform group-hover:translate-x-1" />
          </Link>

          <Link
            to="/timepieces"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.02] px-6 py-3.5 font-mono text-[11px] tracking-[0.2em] text-slate-300 uppercase transition-all hover:border-[#C9A96E]/50 hover:text-[#E2C48E]"
          >
            <span>EXPLORE TIMEPIECES</span>
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
