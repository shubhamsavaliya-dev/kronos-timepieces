import { motion } from 'framer-motion';

interface PageHeaderProps {
  eyebrow: string;
  titleSans: string;
  titleSerif: string;
  subtitle: string;
}

export function PageHeader({
  eyebrow,
  titleSans,
  titleSerif,
  subtitle,
}: PageHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      className="border-b border-white/10 pb-10"
    >
      <div className="mb-4 flex items-center gap-3">
        <span className="relative flex h-2 w-2 items-center justify-center">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#C9A96E] opacity-75" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#C9A96E] shadow-[0_0_8px_rgba(201,169,110,0.9)]" />
        </span>
        <span className="font-mono text-[11px] tracking-[0.22em] text-[#C9A96E] uppercase">
          {eyebrow}
        </span>
      </div>

      <h1 className="mb-4 tracking-tight">
        <span className="font-sans text-4xl leading-tight font-bold text-white sm:text-5xl">
          {titleSans}{' '}
        </span>
        <span className="bg-gradient-to-r from-[#E2C48E] via-[#D8B87E] to-[#C9A96E] bg-clip-text pr-2 font-serif text-4xl leading-tight font-normal text-transparent italic sm:text-5xl">
          {titleSerif}
        </span>
      </h1>

      <p className="max-w-2xl font-sans text-sm leading-relaxed text-slate-400 sm:text-[15px]">
        {subtitle}
      </p>
    </motion.div>
  );
}
