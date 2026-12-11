import { motion, useScroll, useSpring } from 'framer-motion';

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 right-0 left-0 z-[60] h-[1px] origin-left bg-gradient-to-r from-[#C9A96E] via-[#E2C48E] to-[#C9A96E] shadow-[0_0_8px_rgba(201,169,110,0.85)]"
    />
  );
}
