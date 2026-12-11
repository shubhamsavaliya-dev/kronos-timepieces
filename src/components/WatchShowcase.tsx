import { useRef } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import type { WatchModel } from '../data/watches';

interface WatchShowcaseProps {
  activeModel: WatchModel;
}

export function WatchShowcase({ activeModel }: WatchShowcaseProps) {
  const stageRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 20, mass: 0.6 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 20, mass: 0.6 });

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-5, 5]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [5, -5]);

  const hudTranslateX = useTransform(smoothX, [-0.5, 0.5], [10, -10]);
  const hudTranslateY = useTransform(smoothY, [-0.5, 0.5], [10, -10]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(Math.max(-0.5, Math.min(0.5, nx)));
    mouseY.set(Math.max(-0.5, Math.min(0.5, ny)));
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  // Subtle tonal filter variation across models while keeping photographic fidelity
  const watchFilter =
    activeModel.tabNumber === '01'
      ? 'brightness(1) contrast(1.03) saturate(1)'
      : activeModel.tabNumber === '02'
        ? 'brightness(0.99) contrast(1.06) saturate(0.92)'
        : 'brightness(0.94) contrast(1.1) saturate(0.84)';

  return (
    <div
      ref={stageRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex h-full w-full items-center justify-center pt-8 pb-6 lg:pt-6 lg:pb-4"
      style={{ perspective: 1200 }}
    >
      {/* Subtle Ambient Radial Glows Behind the Watch */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <motion.div
          animate={{
            opacity:
              activeModel.tabNumber === '01'
                ? 1
                : activeModel.tabNumber === '02'
                  ? 0.75
                  : 0.65,
            scale: activeModel.tabNumber === '01' ? 1 : 0.95,
          }}
          transition={{ duration: 0.7 }}
          className="absolute h-[400px] w-[400px] rounded-full sm:h-[500px] sm:w-[500px]"
          style={{
            background:
              'radial-gradient(circle at center, rgba(201, 169, 110, 0.10) 0%, rgba(201, 169, 110, 0.03) 45%, transparent 72%)',
          }}
        />
        <motion.div
          animate={{
            opacity:
              activeModel.tabNumber === '02'
                ? 1.15
                : activeModel.tabNumber === '03'
                  ? 0.9
                  : 0.85,
          }}
          transition={{ duration: 0.7 }}
          className="absolute h-[440px] w-[440px] translate-x-6 -translate-y-2 rounded-full sm:h-[550px] sm:w-[550px]"
          style={{
            background:
              'radial-gradient(circle at center, rgba(59, 130, 246, 0.08) 0%, rgba(59, 130, 246, 0.025) 45%, transparent 72%)',
          }}
        />
      </div>

      {/* Concentric Technical HUD Rings & Aerospace Reticle */}
      <motion.div
        aria-hidden="true"
        style={{ x: hudTranslateX, y: hudTranslateY }}
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <div className="relative flex h-[340px] w-[340px] items-center justify-center sm:h-[450px] sm:w-[450px] lg:h-[480px] lg:w-[480px] xl:h-[530px] xl:w-[530px]">
          <svg
            viewBox="0 0 600 600"
            className="h-full w-full overflow-visible"
            fill="none"
          >
            <motion.g
              animate={{ rotate: 360 }}
              transition={{ duration: 120, repeat: Infinity, ease: 'linear' }}
              style={{ transformOrigin: '300px 300px' }}
            >
              <circle
                cx="300"
                cy="300"
                r="282"
                stroke="rgba(255,255,255,0.06)"
                strokeWidth="1"
                strokeDasharray="3 9"
              />
              <path
                d="M 300 18 A 282 282 0 0 1 499 101"
                stroke="rgba(201,169,110,0.28)"
                strokeWidth="1"
              />
              <path
                d="M 300 582 A 282 282 0 0 1 101 499"
                stroke="rgba(59,130,246,0.22)"
                strokeWidth="1"
              />
            </motion.g>

            <circle
              cx="300"
              cy="300"
              r="242"
              stroke="rgba(255,255,255,0.07)"
              strokeWidth="0.75"
            />

            <motion.g
              animate={{ rotate: -360 }}
              transition={{ duration: 160, repeat: Infinity, ease: 'linear' }}
              style={{ transformOrigin: '300px 300px' }}
            >
              <circle
                cx="300"
                cy="300"
                r="214"
                stroke="rgba(201,169,110,0.12)"
                strokeWidth="0.75"
                strokeDasharray="1 11"
              />
            </motion.g>

            <line
              x1="300"
              y1="0"
              x2="300"
              y2="46"
              stroke="rgba(255,255,255,0.10)"
              strokeWidth="0.75"
            />
            <line
              x1="300"
              y1="554"
              x2="300"
              y2="600"
              stroke="rgba(255,255,255,0.10)"
              strokeWidth="0.75"
            />
            <line
              x1="-12"
              y1="300"
              x2="46"
              y2="300"
              stroke="rgba(255,255,255,0.10)"
              strokeWidth="0.75"
            />
            <line
              x1="554"
              y1="300"
              x2="612"
              y2="300"
              stroke="rgba(255,255,255,0.10)"
              strokeWidth="0.75"
            />

            <text
              x="306"
              y="18"
              fill="rgba(255,255,255,0.28)"
              fontSize="8.5"
              fontFamily="JetBrains Mono, monospace"
              letterSpacing="2"
            >
              000°
            </text>
            <text
              x="568"
              y="293"
              fill="rgba(255,255,255,0.28)"
              fontSize="8.5"
              fontFamily="JetBrains Mono, monospace"
              letterSpacing="2"
            >
              090°
            </text>
            <text
              x="306"
              y="590"
              fill="rgba(255,255,255,0.28)"
              fontSize="8.5"
              fontFamily="JetBrains Mono, monospace"
              letterSpacing="2"
            >
              180°
            </text>
          </svg>

          {/* Upper-Right Coordinate Tag safely positioned inside hero stage below navbar */}
          <div className="absolute top-6 right-0 hidden items-center gap-2 sm:flex md:top-8 md:right-2">
            <span className="h-[1px] w-7 bg-gradient-to-r from-[#C9A96E]/60 to-transparent" />
            <div className="rounded-sm border border-white/10 bg-[#070A11]/85 px-2.5 py-1 backdrop-blur-md">
              <AnimatePresence mode="wait">
                <motion.span
                  key={activeModel.hudTag}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.28 }}
                  className="block font-mono text-[10px] tracking-[0.2em] text-[#E2C48E]"
                >
                  {activeModel.hudTag}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>

          {/* Lower-Left Telemetry Coordinate Tag */}
          <div className="absolute bottom-4 left-0 hidden items-center gap-2 sm:flex md:-left-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#3B82F6]/70 shadow-[0_0_8px_rgba(59,130,246,0.75)]" />
            <AnimatePresence mode="wait">
              <motion.span
                key={activeModel.coordinates}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="font-mono text-[9px] tracking-[0.22em] text-white/35 uppercase"
              >
                {activeModel.coordinates}
              </motion.span>
            </AnimatePresence>
          </div>
        </div>
      </motion.div>

      {/* Entrance Animation + Interactive 3D Tilt + Idle Floating Watch Image */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className="relative z-10 flex items-center justify-center"
      >
        <motion.div
          animate={{ y: [-6, 6, -6] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="relative flex items-center justify-center"
        >
          <img
            src={activeModel.heroImage}
            alt={`Kronos ${activeModel.name} Skeletonized Tourbillon Watch`}
            draggable={false}
            style={{ filter: watchFilter }}
            className="pointer-events-none h-auto w-[265px] select-none object-contain transition-[filter] duration-700 sm:w-[355px] lg:w-[390px] xl:w-[445px]"
          />

          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 rounded-sm border border-white/10 bg-[#070A11]/85 px-2.5 py-0.5 backdrop-blur-md sm:hidden">
            <span className="font-mono text-[10px] tracking-[0.18em] text-[#E2C48E]">
              {activeModel.hudTag}
            </span>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
