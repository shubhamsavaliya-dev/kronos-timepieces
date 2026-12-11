import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Clock, MapPin, ShieldCheck } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import type { BoutiqueLocation } from '../data/watches';

interface SalonInfo {
  boutiqueKey: BoutiqueLocation;
  title: string;
  address: string;
  coordinates: string;
  hours: string;
  loungeFeatures: string[];
}

const SALONS: SalonInfo[] = [
  {
    boutiqueKey: 'Geneva',
    title: 'Geneva — Rue du Rhône',
    address: 'Rue du Rhône 42, 1204 Genève, Switzerland',
    coordinates: '46.2044° N // 06.1432° E',
    hours: 'Mon – Sat · 10:00 – 19:00 CET',
    loungeFeatures: [
      'Master Watchmaker Assembly Bench',
      '1984 Heritage Movement Vault',
      'Private Bespoke Commission Suite',
    ],
  },
  {
    boutiqueKey: 'Zurich',
    title: 'Zurich — Bahnhofstrasse',
    address: 'Bahnhofstrasse 64, 8001 Zürich, Switzerland',
    coordinates: '47.3724° N // 08.5389° E',
    hours: 'Mon – Sat · 10:00 – 18:30 CET',
    loungeFeatures: [
      'Chronometry Calibration Lounge',
      'Discreet Ground-Floor Transfer Bay',
      'Collector Rare-Edition Library',
    ],
  },
  {
    boutiqueKey: 'Dubai',
    title: 'Dubai — DIFC',
    address: 'Gate Village 08, DIFC, Dubai, UAE',
    coordinates: '25.2116° N // 55.2816° E',
    hours: 'Daily · 11:00 – 22:00 GST',
    loungeFeatures: [
      'Private Penthouse Viewing Salon',
      'Dedicated Arabic & English Concierge',
      'Bespoke Engraving & Strap Atelier',
    ],
  },
  {
    boutiqueKey: 'Mumbai',
    title: 'Mumbai — Kala Ghoda',
    address: 'Rampart Row, Kala Ghoda, Mumbai 400001, India',
    coordinates: '18.9281° N // 72.8323° E',
    hours: 'Tue – Sun · 11:00 – 20:00 IST',
    loungeFeatures: [
      'Invite-Only Heritage Gallery',
      'Certified Swiss Service Intake',
      'Private Allocation Consultation Room',
    ],
  },
];

export function AtelierPage() {
  const navigate = useNavigate();

  const handleBookSalon = (boutiqueKey: BoutiqueLocation) => {
    navigate(`/concierge?boutique=${encodeURIComponent(boutiqueKey)}`, {
      state: { boutique: boutiqueKey },
    });
  };

  return (
    <main className="mx-auto w-full max-w-[1600px] flex-1 px-6 py-12 md:px-12 md:py-16">
      <PageHeader
        eyebrow="GENEVA MANUFACTURE // EST. 1984"
        titleSans="Inside the"
        titleSerif="KRONOS Atelier."
        subtitle="Founded in Geneva in 1984, our manufacture and private collector salons host fewer than sixty bespoke timepiece commissions each year."
      />

      {/* Boutique & Salon Directory */}
      <section aria-label="Flagship Boutiques and Salons" className="mt-12">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <span className="font-mono text-[11px] tracking-[0.22em] text-[#C9A96E] uppercase">
            GLOBAL PRIVATE SALON DIRECTORY // 04 FLAGSHIPS
          </span>
          <span className="font-mono text-[10px] tracking-[0.18em] text-slate-500 uppercase">
            BY PRIVATE APPOINTMENT ONLY
          </span>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {SALONS.map((salon, index) => (
            <motion.article
              key={salon.boutiqueKey}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: index * 0.06 }}
              className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0B0F17]/70 p-7 transition-colors duration-300 hover:border-[#C9A96E]/50 sm:p-8"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                  <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-[#C9A96E] uppercase">
                    <MapPin className="h-3.5 w-3.5" />
                    <span>{salon.boutiqueKey}</span>
                  </div>
                  <span className="font-mono text-[10px] tracking-[0.16em] text-slate-500">
                    {salon.coordinates}
                  </span>
                </div>

                <h2 className="mt-5 font-sans text-2xl font-semibold text-white">
                  {salon.title}
                </h2>
                <p className="mt-1.5 text-sm text-slate-400">{salon.address}</p>

                <div className="mt-4 flex items-center gap-2 font-mono text-xs text-slate-300">
                  <Clock className="h-3.5 w-3.5 text-[#C9A96E]" />
                  <span>{salon.hours}</span>
                </div>

                <div className="mt-6 border-t border-white/10 pt-5">
                  <span className="mb-3 block font-mono text-[10px] tracking-[0.2em] text-slate-500 uppercase">
                    PRIVATE LOUNGE FEATURES
                  </span>
                  <ul className="space-y-2">
                    {salon.loungeFeatures.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-2.5 text-xs text-slate-300"
                      >
                        <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#C9A96E]/80" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 border-t border-white/10 pt-5">
                <button
                  type="button"
                  onClick={() => handleBookSalon(salon.boutiqueKey)}
                  className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-[#C9A96E]/55 bg-[#C9A96E]/10 px-5 py-2.5 font-mono text-[10px] font-medium tracking-[0.18em] text-[#E2C48E] uppercase transition-all hover:border-[#E2C48E] hover:bg-[#C9A96E]/20 hover:text-white"
                >
                  <span>Request Appointment Here</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </main>
  );
}
