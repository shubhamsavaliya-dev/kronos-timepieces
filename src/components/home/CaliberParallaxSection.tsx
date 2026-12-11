import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { WATCHES } from '../../data/watches';

interface EngineeringHighlight {
  id: string;
  title: string;
  metric: string;
  summary: string;
}

const HIGHLIGHTS: EngineeringHighlight[] = [
  {
    id: '01',
    title: '01. Flying Tourbillon Cage',
    metric: '0.42g TITANIUM CAGE // 60S ROTATION',
    summary:
      'Cantilevered without an upper bridge, our 60-second flying tourbillon eliminates gravitational rate variance while exposing every bevel of the balance assembly.',
  },
  {
    id: '02',
    title: '02. Dual-Barrel 120h Reserve',
    metric: '5 DAYS AUTONOMY // COAXIAL TORQUE',
    summary:
      'Twin series-coupled mainspring barrels deliver linear amplitude across five full days of uninterrupted chronometric operation.',
  },
  {
    id: '03',
    title: '03. Grade 5 Titanium Chassis',
    metric: '5-AXIS MILLED // FORGED CARBON BEZEL',
    summary:
      'Aerospace-grade Ti-6Al-4V mid-case paired with high-pressure forged carbon layers yields extraordinary rigidity at featherweight wrist balance.',
  },
];

export function CaliberParallaxSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeHighlight, setActiveHighlight] = useState('01');

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], [42, -42]);
  const parallaxRotate = useTransform(scrollYProgress, [0, 1], [-2.5, 2.5]);

  const currentHighlight =
    HIGHLIGHTS.find((h) => h.id === activeHighlight) ?? HIGHLIGHTS[0];

  return (
    <section
      id="section-03"
      ref={sectionRef}
      className="relative scroll-mt-20 border-t border-white/10 bg-[#05070B] py-20 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1600px] px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12"
        >
          <div className="mb-3 flex items-center gap-2.5 font-mono text-[11px] tracking-[0.22em] text-[#C9A96E] uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C9A96E] shadow-[0_0_8px_rgba(201,169,110,0.9)]" />
            <span>03 // IN-HOUSE CALIBERS</span>
          </div>
          <h2 className="font-sans text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Anatomy of{' '}
            <span className="bg-gradient-to-r from-[#E2C48E] to-[#C9A96E] bg-clip-text pr-2 font-serif font-normal text-transparent italic">
              perpetual motion.
            </span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left: Scroll-Parallax Dark Studio Visual */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex min-h-[380px] items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#070A11] p-8 sm:min-h-[480px]"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at center, rgba(201, 169, 110, 0.11) 0%, rgba(59, 130, 246, 0.07) 48%, transparent 72%)',
              }}
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-[340px] w-[340px] rounded-full border border-white/[0.06] sm:h-[420px] sm:w-[420px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-[260px] w-[260px] rounded-full border border-dashed border-[#C9A96E]/20 sm:h-[320px] sm:w-[320px]"
            />

            <motion.img
              src={WATCHES[0].heroImage}
              alt="Caliber K-904X Architecture"
              draggable={false}
              style={{ y: parallaxY, rotate: parallaxRotate }}
              className="relative z-10 h-64 w-64 select-none object-contain sm:h-80 sm:w-80 lg:h-96 lg:w-96"
            />

            <div className="absolute bottom-4 left-5 z-20 rounded border border-white/10 bg-[#05070B]/85 px-3 py-1.5 backdrop-blur-md">
              <span className="font-mono text-[10px] tracking-[0.18em] text-[#E2C48E] uppercase">
                {currentHighlight.metric}
              </span>
            </div>
          </motion.div>

          {/* Right: 3 Sequential Interactive Engineering Highlights */}
          <div className="flex flex-col gap-4">
            {HIGHLIGHTS.map((item, idx) => {
              const isActive = activeHighlight === item.id;
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveHighlight(item.id)}
                  onMouseEnter={() => setActiveHighlight(item.id)}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.6,
                    delay: idx * 0.1,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`w-full cursor-pointer rounded-2xl border p-6 text-left transition-all duration-300 ${
                    isActive
                      ? 'border-[#C9A96E]/60 bg-[#0B0F17]/90 shadow-[0_0_28px_rgba(201,169,110,0.08)]'
                      : 'border-white/10 bg-[#080B12]/50 hover:border-white/25'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <h3
                      className={`font-sans text-lg font-semibold transition-colors ${
                        isActive ? 'text-white' : 'text-slate-300'
                      }`}
                    >
                      {item.title}
                    </h3>
                    <span
                      className={`h-2 w-2 rounded-full transition-colors ${
                        isActive
                          ? 'bg-[#C9A96E] shadow-[0_0_10px_rgba(201,169,110,0.9)]'
                          : 'bg-white/15'
                      }`}
                    />
                  </div>
                  <p className="mt-2 font-mono text-[10px] tracking-[0.18em] text-[#C9A96E]/90 uppercase">
                    {item.metric}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">
                    {item.summary}
                  </p>
                </motion.button>
              );
            })}

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, delay: 0.28 }}
              className="pt-3"
            >
              <Link
                to="/calibers"
                className="group inline-flex items-center gap-2.5 rounded-full border border-[#C9A96E]/50 bg-[#090D16] px-6 py-3 font-mono text-[11px] tracking-[0.2em] text-[#E2C48E] uppercase transition-all hover:border-[#E2C48E] hover:bg-[#C9A96E]/10 hover:text-white"
              >
                <span>EXPLORE ALL CALIBERS</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
