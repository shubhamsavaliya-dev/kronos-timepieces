import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { animate, motion, useInView } from 'framer-motion';
import { ArrowRight, Layers, MapPin } from 'lucide-react';

interface CounterMetric {
  target: number;
  suffix: string;
  label: string;
}

const METRICS: CounterMetric[] = [
  { target: 342, suffix: '', label: 'Hand-Finished Components' },
  { target: 480, suffix: 'h', label: 'Assembly Time' },
  { target: 25, suffix: '', label: 'Pieces Per Year' },
  { target: 100, suffix: '%', label: 'Geneva Seal Certified' },
];

function AnimatedCounter({ target, suffix }: { target: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, target, {
      duration: 1.4,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, target]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

export function CraftsmanshipMetricsSection() {
  return (
    <section
      id="section-04"
      className="relative scroll-mt-20 bg-[#05070B] pt-4 pb-20 lg:pb-28"
    >
      {/* Full-Width Dark Glass Metrics Band */}
      <div className="border-y border-white/10 bg-[#0B0F17]/60 backdrop-blur-md">
        <div className="mx-auto grid w-full max-w-[1600px] grid-cols-2 divide-y divide-white/10 px-6 py-10 md:px-12 lg:grid-cols-4 lg:divide-x lg:divide-y-0 lg:py-12">
          {METRICS.map((metric, idx) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
              className="flex flex-col items-start justify-center py-5 lg:px-8 lg:py-2 lg:first:pl-0 lg:last:pr-0"
            >
              <span className="bg-gradient-to-r from-[#E2C48E] to-[#C9A96E] bg-clip-text font-mono text-4xl font-semibold tracking-tight text-transparent sm:text-5xl">
                <AnimatedCounter target={metric.target} suffix={metric.suffix} />
              </span>
              <span className="mt-2 font-mono text-[11px] tracking-[0.2em] text-slate-400 uppercase">
                {metric.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Two-Card Editorial Split linking to /craftsmanship and /atelier */}
      <div className="mx-auto mt-16 grid w-full max-w-[1600px] grid-cols-1 gap-8 px-6 md:grid-cols-2 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        >
          <Link
            to="/craftsmanship"
            className="group flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#0B0F17]/65 p-8 transition-all duration-300 hover:border-[#C9A96E]/50"
          >
            <div>
              <div className="mb-5 flex items-center justify-between">
                <span className="font-mono text-[10px] tracking-[0.22em] text-[#C9A96E] uppercase">
                  04A // SAVOIR-FAIRE
                </span>
                <Layers className="h-4 w-4 text-[#C9A96E]/80" />
              </div>
              <h3 className="font-sans text-2xl font-bold text-white">
                Hand-Drawn{' '}
                <span className="font-serif font-normal text-[#E2C48E] italic">
                  Craftsmanship.
                </span>
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                Gentian-wood interior anglage, specular black polishing, and
                500-hour six-position observatory regulation on every skeletonized
                bridge.
              </p>
            </div>
            <div className="mt-8 inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-[#E2C48E] uppercase transition-colors group-hover:text-white">
              <span>EXPLORE CRAFTSMANSHIP</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </div>
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          <Link
            to="/atelier"
            className="group flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#0B0F17]/65 p-8 transition-all duration-300 hover:border-[#C9A96E]/50"
          >
            <div>
              <div className="mb-5 flex items-center justify-between">
                <span className="font-mono text-[10px] tracking-[0.22em] text-[#C9A96E] uppercase">
                  04B // GENEVA MANUFACTURE
                </span>
                <MapPin className="h-4 w-4 text-[#C9A96E]/80" />
              </div>
              <h3 className="font-sans text-2xl font-bold text-white">
                Rue du Rhône{' '}
                <span className="font-serif font-normal text-[#E2C48E] italic">
                  Atelier.
                </span>
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                Fourteen master horologists crafting fewer than sixty bespoke
                commissions annually along Geneva&apos;s historic lakeside
                promenade.
              </p>
            </div>
            <div className="mt-8 inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-[#E2C48E] uppercase transition-colors group-hover:text-white">
              <span>VISIT THE ATELIER</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </div>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
