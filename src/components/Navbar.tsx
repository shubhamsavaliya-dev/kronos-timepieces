import { useEffect, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Menu, Shield, X } from 'lucide-react';
import { CURRENCIES, useCurrency } from '../context/CurrencyContext';
import { NAV_ITEMS } from '../data/watches';
import { KronosMark } from './KronosMark';

export function Navbar() {
  const { currency, setCurrency, currentConfig } = useCurrency();
  const [currencyOpen, setCurrencyOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!currencyOpen) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setCurrencyOpen(false);
      }
    };
    window.addEventListener('mousedown', handleClickOutside);
    return () => window.removeEventListener('mousedown', handleClickOutside);
  }, [currencyOpen]);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#05070B]/80 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-[1600px] items-center justify-between px-6 py-4 md:px-12 md:py-5">
        {/* Left: KRONOS Brand linking home */}
        <Link to="/" className="group flex items-center gap-3 focus:outline-none">
          <KronosMark />
          <div className="flex flex-col">
            <span className="font-sans text-sm font-semibold tracking-[0.3em] text-white transition-colors group-hover:text-[#E2C48E]">
              KRONOS
            </span>
            <span className="font-mono text-[8px] tracking-[0.34em] text-white/40 uppercase">
              GENÈVE
            </span>
          </div>
        </Link>

        {/* Center: Tracked-out uppercase NavLink items */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-4 lg:flex xl:gap-8"
        >
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `relative py-1 font-sans text-[11px] font-medium tracking-[0.22em] transition-colors duration-300 ${
                  isActive ? 'text-white' : 'text-slate-400 hover:text-white'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="navActiveDot"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute -bottom-1.5 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#C9A96E] shadow-[0_0_10px_rgba(201,169,110,0.95)]"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Right: Pill CTA linking to /concierge + Global Currency Selector + ADMIN link */}
        <div className="hidden items-center gap-4 md:flex">
          <Link
            to="/concierge"
            className="rounded-full border border-[#C9A96E]/45 bg-[#C9A96E]/[0.07] px-4 py-2 font-mono text-[10px] font-medium tracking-[0.16em] text-[#E2C48E] uppercase transition-all duration-300 hover:border-[#C9A96E]/85 hover:bg-[#C9A96E]/15 hover:text-white hover:shadow-[0_0_24px_rgba(201,169,110,0.25)] xl:px-5"
          >
            BOOK PRIVATE VIEWING
          </Link>

          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              onClick={() => setCurrencyOpen((prev) => !prev)}
              className="flex cursor-pointer items-center gap-1.5 font-mono text-[11px] tracking-[0.14em] text-slate-300 transition-colors hover:text-white"
              aria-expanded={currencyOpen}
              aria-label="Select display currency"
            >
              <span>{currentConfig.navLabel}</span>
              <ChevronDown
                className={`h-3 w-3 text-[#C9A96E] transition-transform duration-200 ${
                  currencyOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            <AnimatePresence>
              {currencyOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.97 }}
                  transition={{ duration: 0.16 }}
                  className="absolute right-0 mt-3 w-36 overflow-hidden rounded-lg border border-white/10 bg-[#0B0F17]/95 p-1 shadow-2xl backdrop-blur-xl"
                >
                  {CURRENCIES.map((option) => (
                    <button
                      key={option.code}
                      type="button"
                      onClick={() => {
                        setCurrency(option.code);
                        setCurrencyOpen(false);
                      }}
                      className={`flex w-full cursor-pointer items-center justify-between rounded px-3 py-1.5 text-left font-mono text-[10px] tracking-[0.14em] transition-colors ${
                        currency === option.code
                          ? 'bg-[#C9A96E]/15 text-[#E2C48E]'
                          : 'text-slate-400 hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      <span>{option.dropdownLabel}</span>
                      {currency === option.code && (
                        <span className="h-1 w-1 rounded-full bg-[#C9A96E]" />
                      )}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <NavLink
            to="/admin"
            className={({ isActive }) =>
              `inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-[10px] tracking-[0.16em] uppercase transition-all duration-200 ${
                isActive
                  ? 'border-[#C9A96E] bg-[#C9A96E]/15 text-[#E2C48E]'
                  : 'border-white/15 bg-white/[0.02] text-slate-300 hover:border-[#C9A96E]/60 hover:text-white'
              }`
            }
          >
            <Shield className="h-3.5 w-3.5 text-[#C9A96E]" />
            <span>ADMIN</span>
          </NavLink>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="inline-flex cursor-pointer items-center justify-center rounded-full border border-white/15 p-2 text-slate-300 transition-colors hover:border-[#C9A96E]/50 hover:text-white md:hidden"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Responsive mobile drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-white/10 bg-[#06090F]/95 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-3 px-6 py-5">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center justify-between py-1.5 font-sans text-xs tracking-[0.22em] ${
                      isActive ? 'text-white' : 'text-slate-400'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="h-1.5 w-1.5 rounded-full bg-[#C9A96E] shadow-[0_0_8px_rgba(201,169,110,0.9)]" />
                      )}
                    </>
                  )}
                </NavLink>
              ))}

              <div className="mt-2 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                <Link
                  to="/concierge"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-full border border-[#C9A96E]/45 bg-[#C9A96E]/10 px-4 py-2 font-mono text-[10px] tracking-[0.16em] text-[#E2C48E]"
                >
                  BOOK PRIVATE VIEWING
                </Link>
                <div className="flex items-center gap-2.5">
                  <NavLink
                    to="/admin"
                    onClick={() => setMobileMenuOpen(false)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.03] px-3 py-1.5 font-mono text-[10px] tracking-[0.14em] text-slate-200 hover:border-[#C9A96E]/50"
                  >
                    <Shield className="h-3 w-3 text-[#C9A96E]" />
                    <span>ADMIN</span>
                  </NavLink>
                  <button
                    type="button"
                    onClick={() => {
                      const idx = CURRENCIES.findIndex((c) => c.code === currency);
                      const next = CURRENCIES[(idx + 1) % CURRENCIES.length];
                      setCurrency(next.code);
                    }}
                    className="cursor-pointer rounded border border-white/10 px-2.5 py-1 font-mono text-[11px] tracking-[0.14em] text-slate-300 transition-colors hover:border-[#C9A96E]/40 hover:text-white"
                    aria-label="Cycle currency"
                  >
                    {currentConfig.navLabel}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
