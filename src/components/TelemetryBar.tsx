import { AnimatePresence, motion } from 'framer-motion';
import type { WatchModel } from '../data/watches';

interface TelemetryBarProps {
  activeModel: WatchModel;
}

export function TelemetryBar({ activeModel }: TelemetryBarProps) {
  return (
    <section
      aria-label="Timepiece Technical Telemetry"
      className="relative z-30 w-full border-t border-white/10 bg-[#05070B]/85 backdrop-blur-md"
    >
      <div className="mx-auto grid w-full max-w-[1600px] grid-cols-2 divide-y divide-white/10 px-6 py-4 sm:grid-cols-3 lg:grid-cols-5 lg:divide-x lg:divide-y-0 lg:px-12 lg:py-5">
        {activeModel.specs.map((spec, idx) => (
          <div
            key={spec.label}
            className={`flex flex-col justify-center py-2.5 lg:py-0 ${
              idx === 0
                ? 'pr-3 lg:pr-5'
                : idx === activeModel.specs.length - 1
                  ? 'col-span-2 sm:col-span-1 lg:pl-5'
                  : 'px-3 lg:px-5'
            }`}
          >
            <span className="mb-1 font-mono text-[10px] tracking-[0.22em] text-slate-500 uppercase">
              {spec.label}
            </span>

            <div className="relative min-h-[1.35rem] overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.span
                  key={`${activeModel.id}-${spec.label}`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{
                    duration: 0.34,
                    delay: idx * 0.04,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="block font-mono text-xs leading-snug font-medium tracking-[0.02em] text-slate-100 xl:text-[13px]"
                >
                  {spec.value}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
