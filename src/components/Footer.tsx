import { Link } from 'react-router-dom';
import { NAV_ITEMS } from '../data/watches';
import { KronosMark } from './KronosMark';

export function Footer() {
  return (
    <footer className="relative z-20 border-t border-white/10 bg-[#04060A]">
      <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-8 px-6 py-10 md:px-12 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-8">
          <Link to="/" className="group flex items-center gap-3">
            <KronosMark className="h-6 w-6" />
            <span className="font-sans text-xs font-semibold tracking-[0.3em] text-white transition-colors group-hover:text-[#E2C48E]">
              KRONOS
            </span>
          </Link>
          <p className="font-mono text-[10px] tracking-[0.18em] text-slate-500 uppercase">
            RUE DU RHÔNE 42, 1204 GENÈVE · SWITZERLAND
          </p>
        </div>

        <nav
          aria-label="Footer Navigation"
          className="flex flex-wrap items-center gap-x-6 gap-y-2"
        >
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className="font-mono text-[10px] tracking-[0.2em] text-slate-400 uppercase transition-colors hover:text-[#E2C48E]"
            >
              {item.label}
            </Link>
          ))}
          <Link
            to="/admin"
            className="font-mono text-[10px] tracking-[0.2em] text-[#C9A96E]/75 uppercase transition-colors hover:text-[#E2C48E]"
          >
            Admin Atelier
          </Link>
        </nav>

        <p className="font-mono text-[10px] tracking-[0.16em] text-slate-600 uppercase">
          © 2026 KRONOS HAUTE HORLOGERIE. ALL RIGHTS RESERVED.
        </p>
      </div>
    </footer>
  );
}
