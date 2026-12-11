import { useEffect, useState } from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  User,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { useAppointments } from '../context/AppointmentsContext';
import { useCurrency } from '../context/CurrencyContext';
import {
  BOUTIQUES,
  FALLBACK_WATCH_IMAGE,
  WATCHES,
  type BoutiqueLocation,
  type WatchId,
} from '../data/watches';
import { WHATSAPP_TARGET_DISPLAY } from '../utils/whatsapp';

const SERVICE_TYPES = [
  'Private Salon Viewing',
  'Bespoke Commission',
  'Watch Servicing',
  'Allocation Inquiry',
] as const;

type ServiceType = (typeof SERVICE_TYPES)[number];

const TIME_SLOTS = ['10:30', '14:00', '16:30', '18:30'] as const;

interface BookingErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  date?: string;
}

function isValidBoutique(
  value: string | null | undefined
): value is BoutiqueLocation {
  return Boolean(value && BOUTIQUES.includes(value as BoutiqueLocation));
}

function generateAppointmentId(): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `KRN-APT-${num}`;
}

export function ConciergePage() {
  const { formatPrice } = useCurrency();
  const { createAppointment } = useAppointments();
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const routeState = location.state as { boutique?: string } | null;

  const initialBoutiqueParam =
    routeState?.boutique ?? searchParams.get('boutique');

  const [serviceType, setServiceType] = useState<ServiceType>(
    'Private Salon Viewing'
  );
  const [boutique, setBoutique] = useState<BoutiqueLocation>(
    isValidBoutique(initialBoutiqueParam) ? initialBoutiqueParam : 'Geneva'
  );
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState<string>('14:00');
  const [selectedWatchId, setSelectedWatchId] = useState<WatchId>('chrono-zero');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [errors, setErrors] = useState<BookingErrors>({});
  const [appointmentId, setAppointmentId] = useState<string | null>(null);
  const [whatsappUrl, setWhatsappUrl] = useState<string>('');

  useEffect(() => {
    const incoming = routeState?.boutique ?? searchParams.get('boutique');
    if (isValidBoutique(incoming)) {
      setBoutique(incoming);
    }
  }, [routeState?.boutique, searchParams]);

  const selectedModel =
    WATCHES.find((m) => m.id === selectedWatchId) ?? WATCHES[0];

  const validate = (): boolean => {
    const nextErrors: BookingErrors = {};
    if (fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (phone.replace(/[^0-9+]/g, '').length < 7) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }
    if (!preferredDate) {
      nextErrors.date = 'Please choose a preferred date.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const newId = generateAppointmentId();
    const { whatsappUrl: url } = createAppointment({
      id: newId,
      clientName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      watchId: selectedWatchId,
      boutique,
      serviceType,
      dateTime: `${preferredDate} ${preferredTime}`,
    });

    setWhatsappUrl(url);
    setAppointmentId(newId);
  };

  return (
    <main className="mx-auto w-full max-w-[1600px] flex-1 px-6 py-12 md:px-12 md:py-16">
      <PageHeader
        eyebrow="PRIVATE CLIENT SERVICES // 24/7 CONCIERGE"
        titleSans="Book a private"
        titleSerif="viewing."
        subtitle="Arrange a confidential salon appointment, bespoke commission, or Swiss servicing consultation with our dedicated horological directors."
      />

      <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="rounded-2xl border border-white/10 bg-[#0B0F17]/75 p-6 sm:p-8"
        >
          <AnimatePresence mode="wait">
            {appointmentId ? (
              <motion.div
                key="confirmed"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                className="py-8 text-center"
              >
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-[#C9A96E]/45 bg-[#C9A96E]/10 text-[#E2C48E]">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <span className="font-mono text-[10px] tracking-[0.24em] text-[#C9A96E] uppercase">
                  APPOINTMENT REGISTERED
                </span>
                <h2 className="mt-2 font-sans text-2xl font-semibold text-white">
                  Concierge Confirmation
                </h2>
                <div className="mx-auto mt-4 inline-block rounded-lg border border-[#C9A96E]/35 bg-[#C9A96E]/[0.06] px-5 py-2.5">
                  <span className="block font-mono text-[9px] tracking-[0.22em] text-slate-400 uppercase">
                    APPOINTMENT ID
                  </span>
                  <span className="font-mono text-base font-semibold tracking-[0.16em] text-[#E2C48E]">
                    {appointmentId}
                  </span>
                </div>

                {/* Live WhatsApp Confirmation Badge & Prominent Fallback CTA */}
                <div className="mx-auto mt-4 flex max-w-md items-center justify-center gap-2 rounded-lg border border-emerald-500/35 bg-emerald-500/10 px-4 py-2 font-mono text-[11px] text-emerald-300">
                  <MessageCircle className="h-3.5 w-3.5 shrink-0" />
                  <span>
                    WhatsApp dispatch prepared for {WHATSAPP_TARGET_DISPLAY} ✓
                  </span>
                </div>

                {whatsappUrl && (
                  <div className="mt-5">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2.5 rounded-full border border-emerald-500/60 bg-emerald-500/15 px-6 py-3 font-mono text-[11px] font-medium tracking-[0.16em] text-emerald-200 uppercase shadow-[0_0_24px_rgba(16,185,129,0.2)] transition-all hover:border-emerald-400 hover:bg-emerald-500/25 hover:text-white"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Send Details on WhatsApp →</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                )}

                <dl className="mx-auto mt-6 max-w-md divide-y divide-white/10 rounded-xl border border-white/10 bg-[#05070B]/80 text-left">
                  <div className="flex justify-between px-4 py-2.5">
                    <dt className="font-mono text-[10px] text-slate-500 uppercase">
                      Service
                    </dt>
                    <dd className="font-mono text-xs text-slate-100">
                      {serviceType}
                    </dd>
                  </div>
                  <div className="flex justify-between px-4 py-2.5">
                    <dt className="font-mono text-[10px] text-slate-500 uppercase">
                      Boutique
                    </dt>
                    <dd className="font-mono text-xs text-slate-100">
                      {boutique}
                    </dd>
                  </div>
                  <div className="flex justify-between px-4 py-2.5">
                    <dt className="font-mono text-[10px] text-slate-500 uppercase">
                      Date & Time
                    </dt>
                    <dd className="font-mono text-xs text-slate-100">
                      {preferredDate} · {preferredTime}
                    </dd>
                  </div>
                  <div className="flex justify-between px-4 py-2.5">
                    <dt className="font-mono text-[10px] text-slate-500 uppercase">
                      Timepiece
                    </dt>
                    <dd className="font-mono text-xs text-[#E2C48E]">
                      {selectedModel.name} ({selectedModel.referenceCode})
                    </dd>
                  </div>
                  <div className="flex justify-between px-4 py-2.5">
                    <dt className="font-mono text-[10px] text-slate-500 uppercase">
                      Client
                    </dt>
                    <dd className="font-mono text-xs text-slate-100">
                      {fullName}
                    </dd>
                  </div>
                </dl>

                <button
                  type="button"
                  onClick={() => setAppointmentId(null)}
                  className="mt-7 cursor-pointer rounded-full border border-[#C9A96E]/55 bg-[#C9A96E]/15 px-6 py-2.5 font-mono text-[11px] tracking-[0.2em] text-[#E2C48E] uppercase transition-colors hover:bg-[#C9A96E]/25 hover:text-white"
                >
                  Book Another Appointment
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="booking-form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                noValidate
                className="space-y-6"
              >
                <div>
                  <label className="mb-2.5 block font-mono text-[10px] tracking-[0.2em] text-slate-400 uppercase">
                    SELECT SERVICE TYPE
                  </label>
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {SERVICE_TYPES.map((type) => {
                      const active = serviceType === type;
                      return (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setServiceType(type)}
                          className={`cursor-pointer rounded-xl border px-4 py-3 text-left font-mono text-[11px] tracking-[0.12em] transition-all ${
                            active
                              ? 'border-[#C9A96E]/75 bg-[#C9A96E]/12 text-[#E2C48E]'
                              : 'border-white/10 bg-[#05070B]/80 text-slate-400 hover:border-white/25 hover:text-white'
                          }`}
                        >
                          {type}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label className="mb-2 flex items-center gap-1.5 font-mono text-[10px] tracking-[0.18em] text-slate-400 uppercase">
                      <MapPin className="h-3 w-3 text-[#C9A96E]" />
                      <span>Boutique</span>
                    </label>
                    <select
                      value={boutique}
                      onChange={(e) =>
                        setBoutique(e.target.value as BoutiqueLocation)
                      }
                      className="w-full rounded-lg border border-white/10 bg-[#05070B] px-3.5 py-2.5 font-mono text-xs text-slate-100 focus:border-[#C9A96E]/60 focus:outline-none"
                    >
                      {BOUTIQUES.map((loc) => (
                        <option key={loc} value={loc}>
                          {loc}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="mb-2 flex items-center gap-1.5 font-mono text-[10px] tracking-[0.18em] text-slate-400 uppercase">
                      <Calendar className="h-3 w-3 text-[#C9A96E]" />
                      <span>Preferred Date *</span>
                    </label>
                    <input
                      type="date"
                      value={preferredDate}
                      onChange={(e) => {
                        setPreferredDate(e.target.value);
                        if (errors.date)
                          setErrors((p) => ({ ...p, date: undefined }));
                      }}
                      className="w-full rounded-lg border border-white/10 bg-[#05070B] px-3.5 py-2.5 font-mono text-xs text-slate-100 focus:border-[#C9A96E]/60 focus:outline-none"
                    />
                    {errors.date && (
                      <p className="mt-1 font-mono text-[10px] text-rose-400">
                        {errors.date}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="mb-2 flex items-center gap-1.5 font-mono text-[10px] tracking-[0.18em] text-slate-400 uppercase">
                      <Clock className="h-3 w-3 text-[#C9A96E]" />
                      <span>Preferred Time</span>
                    </label>
                    <select
                      value={preferredTime}
                      onChange={(e) => setPreferredTime(e.target.value)}
                      className="w-full rounded-lg border border-white/10 bg-[#05070B] px-3.5 py-2.5 font-mono text-xs text-slate-100 focus:border-[#C9A96E]/60 focus:outline-none"
                    >
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot} Local
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="mb-2 block font-mono text-[10px] tracking-[0.2em] text-slate-400 uppercase">
                    TIMEPIECE OF INTEREST
                  </label>
                  <select
                    value={selectedWatchId}
                    onChange={(e) =>
                      setSelectedWatchId(e.target.value as WatchId)
                    }
                    className="w-full rounded-lg border border-white/10 bg-[#05070B] px-4 py-3 font-mono text-xs text-slate-100 focus:border-[#C9A96E]/60 focus:outline-none"
                  >
                    {WATCHES.map((w) => (
                      <option key={w.id} value={w.id}>
                        {w.referenceCode} — {w.name} ({formatPrice(w.basePriceUsd)})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label className="mb-2 flex items-center gap-1.5 font-mono text-[10px] tracking-[0.18em] text-slate-400 uppercase">
                      <User className="h-3 w-3 text-[#C9A96E]" />
                      <span>Full Name *</span>
                    </label>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        if (errors.fullName)
                          setErrors((p) => ({ ...p, fullName: undefined }));
                      }}
                      placeholder="Alexandre Vance"
                      className="w-full rounded-lg border border-white/10 bg-[#05070B] px-3.5 py-2.5 text-xs text-white placeholder:text-slate-600 focus:border-[#C9A96E]/60 focus:outline-none"
                    />
                    {errors.fullName && (
                      <p className="mt-1 font-mono text-[10px] text-rose-400">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="mb-2 flex items-center gap-1.5 font-mono text-[10px] tracking-[0.18em] text-slate-400 uppercase">
                      <Mail className="h-3 w-3 text-[#C9A96E]" />
                      <span>Email *</span>
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email)
                          setErrors((p) => ({ ...p, email: undefined }));
                      }}
                      placeholder="collector@domain.ch"
                      className="w-full rounded-lg border border-white/10 bg-[#05070B] px-3.5 py-2.5 text-xs text-white placeholder:text-slate-600 focus:border-[#C9A96E]/60 focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1 font-mono text-[10px] text-rose-400">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="mb-2 flex items-center gap-1.5 font-mono text-[10px] tracking-[0.18em] text-slate-400 uppercase">
                      <Phone className="h-3 w-3 text-[#C9A96E]" />
                      <span>Phone *</span>
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errors.phone)
                          setErrors((p) => ({ ...p, phone: undefined }));
                      }}
                      placeholder="+41 22 819 04 00"
                      className="w-full rounded-lg border border-white/10 bg-[#05070B] px-3.5 py-2.5 font-mono text-xs text-white placeholder:text-slate-600 focus:border-[#C9A96E]/60 focus:outline-none"
                    />
                    {errors.phone && (
                      <p className="mt-1 font-mono text-[10px] text-rose-400">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <button
                  type="submit"
                  className="group inline-flex cursor-pointer items-center gap-3 rounded-full border border-[#C9A96E]/60 bg-[#C9A96E]/15 px-7 py-3 font-mono text-[11px] font-medium tracking-[0.2em] text-[#E2C48E] uppercase transition-all hover:border-[#E2C48E] hover:bg-[#C9A96E]/25 hover:text-white hover:shadow-[0_0_24px_rgba(201,169,110,0.25)]"
                >
                  <span>CONFIRM PRIVATE APPOINTMENT</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>

        <motion.aside
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#080B12]/60 p-6 sm:p-8"
        >
          <div>
            <span className="font-mono text-[10px] tracking-[0.22em] text-[#C9A96E] uppercase">
              SELECTED REFERENCE // {selectedModel.referenceCode}
            </span>
            <h2 className="mt-2 font-sans text-2xl font-semibold text-white">
              {selectedModel.name}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              {selectedModel.description}
            </p>

            <div className="my-6 flex items-center justify-center rounded-xl border border-white/[0.06] bg-[#05070B] py-5">
              <img
                src={selectedModel.image}
                alt={selectedModel.name}
                onError={(e) => {
                  e.currentTarget.src = FALLBACK_WATCH_IMAGE;
                }}
                style={{ filter: selectedModel.visualPreset.filter }}
                className="h-44 w-44 rounded-xl object-cover shadow-[0_14px_35px_rgba(0,0,0,0.75)]"
              />
            </div>

            <dl className="space-y-3 border-t border-white/10 pt-5">
              {selectedModel.specs.slice(0, 4).map((spec) => (
                <div
                  key={spec.label}
                  className="flex items-baseline justify-between gap-4 border-b border-white/[0.05] pb-2"
                >
                  <dt className="font-mono text-[10px] tracking-[0.18em] text-slate-500 uppercase">
                    {spec.label}
                  </dt>
                  <dd className="text-right font-mono text-xs text-slate-200">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mt-6 flex items-center justify-between rounded-xl border border-[#C9A96E]/20 bg-[#C9A96E]/[0.05] px-4 py-3.5">
            <span className="font-mono text-[10px] tracking-[0.18em] text-slate-400 uppercase">
              GUIDE ALLOCATION
            </span>
            <span className="font-mono text-sm font-medium text-[#E2C48E]">
              {formatPrice(selectedModel.basePriceUsd)}
            </span>
          </div>
        </motion.aside>
      </div>

      <section
        aria-label="Direct Concierge Contact Channels"
        className="mt-12 grid grid-cols-1 divide-y divide-white/10 rounded-2xl border border-white/10 bg-[#0B0F17]/65 md:grid-cols-3 md:divide-x md:divide-y-0"
      >
        <div className="flex items-center gap-4 p-6">
          <Phone className="h-5 w-5 shrink-0 text-[#C9A96E]" />
          <div>
            <span className="block font-mono text-[10px] tracking-[0.2em] text-slate-500 uppercase">
              GENEVA HOTLINE (24/7)
            </span>
            <span className="mt-1 block font-mono text-sm text-white">
              +41 22 819 04 00
            </span>
          </div>
        </div>

        <div className="flex items-center gap-4 p-6">
          <Mail className="h-5 w-5 shrink-0 text-[#C9A96E]" />
          <div>
            <span className="block font-mono text-[10px] tracking-[0.2em] text-slate-500 uppercase">
              ENCRYPTED CONCIERGE DESK
            </span>
            <span className="mt-1 block font-mono text-sm text-white">
              concierge@kronos-horlogerie.ch
            </span>
          </div>
        </div>

        <div className="flex items-center gap-4 p-6">
          <ShieldCheck className="h-5 w-5 shrink-0 text-[#C9A96E]" />
          <div>
            <span className="block font-mono text-[10px] tracking-[0.2em] text-slate-500 uppercase">
              RESPONSE-TIME GUARANTEE
            </span>
            <span className="mt-1 block font-mono text-sm text-[#E2C48E]">
              &lt; 2 Hours Worldwide
            </span>
          </div>
        </div>
      </section>
    </main>
  );
}
