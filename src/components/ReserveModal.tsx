import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  User,
  X,
} from 'lucide-react';
import { useAppointments } from '../context/AppointmentsContext';
import { useCurrency } from '../context/CurrencyContext';
import {
  BOUTIQUES,
  FALLBACK_WATCH_IMAGE,
  WATCHES,
  type BoutiqueLocation,
  type WatchId,
  type WatchModel,
} from '../data/watches';
import { useModalBehavior } from '../hooks/useModalBehavior';
import { WHATSAPP_TARGET_DISPLAY } from '../utils/whatsapp';

interface ReserveModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeWatch: WatchModel;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
}

function generateAllocationCode(): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `KRN-2026-${num}`;
}

export function ReserveModal({
  isOpen,
  onClose,
  activeWatch,
}: ReserveModalProps) {
  const { formatPrice } = useCurrency();
  const { createAppointment } = useAppointments();
  useModalBehavior(isOpen, onClose);

  const [selectedWatchId, setSelectedWatchId] = useState<WatchId>(activeWatch.id);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [boutique, setBoutique] = useState<BoutiqueLocation>('Geneva');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [allocationRef, setAllocationRef] = useState<string | null>(null);
  const [whatsappUrl, setWhatsappUrl] = useState<string>('');

  useEffect(() => {
    if (isOpen) {
      setSelectedWatchId(activeWatch.id);
      setErrors({});
      setAllocationRef(null);
      setWhatsappUrl('');
    }
  }, [isOpen, activeWatch.id]);

  const selectedWatch =
    WATCHES.find((w) => w.id === selectedWatchId) ?? activeWatch;

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (phone.replace(/[^0-9+]/g, '').length < 7) {
      nextErrors.phone = 'Please enter a valid contact phone number.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!validate()) return;

    const code = generateAllocationCode();
    const nowFormatted = new Date().toISOString().slice(0, 16).replace('T', ' ');

    const { whatsappUrl: url } = createAppointment({
      id: code,
      clientName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      watchId: selectedWatch.id,
      boutique,
      serviceType: 'Allocation Inquiry',
      dateTime: nowFormatted,
      notes: notes.trim() || undefined,
    });

    setWhatsappUrl(url);
    setAllocationRef(code);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reserve-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#030508]/80 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-white/10 bg-[#0B0F17]/95 shadow-[0_28px_90px_rgba(0,0,0,0.88)] backdrop-blur-xl"
          >
            <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#C9A96E]/65 to-transparent" />

            <div className="flex items-start justify-between border-b border-white/10 px-6 py-5 sm:px-8">
              <div>
                <span className="mb-1.5 block font-mono text-[10px] tracking-[0.24em] text-[#C9A96E] uppercase">
                  ALLOCATION REGISTRY // PRIVATE COMMISSION
                </span>
                <h2
                  id="reserve-modal-title"
                  className="font-sans text-xl font-semibold text-white"
                >
                  Reserve{' '}
                  <span className="font-serif font-normal text-[#E2C48E] italic">
                    {selectedWatch.name}
                  </span>
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer rounded-full border border-white/10 p-2 text-slate-400 transition-colors hover:border-[#C9A96E]/50 hover:text-white"
                aria-label="Close reservation modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[78vh] overflow-y-auto px-6 py-6 sm:px-8">
              <AnimatePresence mode="wait">
                {allocationRef ? (
                  <motion.div
                    key="confirmation"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                    className="py-5 text-center"
                  >
                    <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-[#C9A96E]/45 bg-[#C9A96E]/10 text-[#E2C48E]">
                      <CheckCircle2 className="h-6 w-6" />
                    </div>
                    <span className="font-mono text-[10px] tracking-[0.24em] text-[#C9A96E] uppercase">
                      ALLOCATION INQUIRY REGISTERED
                    </span>
                    <h3 className="mt-2 font-sans text-xl font-semibold text-white">
                      {selectedWatch.name} · {selectedWatch.referenceCode}
                    </h3>
                    <div className="mx-auto mt-4 inline-block rounded-lg border border-[#C9A96E]/35 bg-[#C9A96E]/[0.06] px-4 py-2">
                      <span className="block font-mono text-[9px] tracking-[0.22em] text-slate-400 uppercase">
                        ALLOCATION REFERENCE
                      </span>
                      <span className="font-mono text-sm font-semibold tracking-[0.16em] text-[#E2C48E]">
                        {allocationRef}
                      </span>
                    </div>

                    {/* Live WhatsApp Confirmation Badge & Prominent Fallback CTA */}
                    <div className="mx-auto mt-4 flex max-w-md items-center justify-center gap-2 rounded-lg border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-2 font-mono text-[11px] text-emerald-300">
                      <MessageCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>
                        WhatsApp dispatch prepared for {WHATSAPP_TARGET_DISPLAY} ✓
                      </span>
                    </div>

                    {whatsappUrl && (
                      <div className="mt-4">
                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full border border-emerald-500/60 bg-emerald-500/15 px-6 py-2.5 font-mono text-[11px] font-medium tracking-[0.16em] text-emerald-200 uppercase shadow-[0_0_22px_rgba(16,185,129,0.2)] transition-all hover:border-emerald-400 hover:bg-emerald-500/25 hover:text-white"
                        >
                          <MessageCircle className="h-3.5 w-3.5" />
                          <span>Send Details on WhatsApp →</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    )}

                    <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-slate-400">
                      Our horological director at the{' '}
                      <span className="text-slate-200">{boutique}</span>{' '}
                      boutique will contact{' '}
                      <span className="text-slate-200">{email}</span> regarding
                      your dossier ({formatPrice(selectedWatch.basePriceUsd)}).
                    </p>
                    <button
                      type="button"
                      onClick={onClose}
                      className="mt-7 cursor-pointer rounded-full border border-[#C9A96E]/55 bg-[#C9A96E]/15 px-7 py-2.5 font-mono text-[11px] tracking-[0.2em] text-[#E2C48E] uppercase transition-all hover:border-[#E2C48E] hover:bg-[#C9A96E]/25 hover:text-white"
                    >
                      Return to Showcase
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-4"
                  >
                    <div className="rounded-xl border border-white/10 bg-[#06090F]/90 p-3.5">
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3.5">
                          <img
                            src={selectedWatch.image}
                            alt={selectedWatch.name}
                            onError={(e) => {
                              e.currentTarget.src = FALLBACK_WATCH_IMAGE;
                            }}
                            className="h-14 w-14 rounded-lg border border-white/10 bg-[#05070B] object-cover"
                          />
                          <div>
                            <span className="block font-mono text-[10px] tracking-[0.2em] text-[#C9A96E] uppercase">
                              REF. {selectedWatch.referenceCode}
                            </span>
                            <span className="block font-sans text-sm font-semibold text-white">
                              {selectedWatch.name}
                            </span>
                            <span className="block font-mono text-[10px] text-slate-400">
                              {selectedWatch.technicalSpecs.diameter} ·{' '}
                              {selectedWatch.edition}
                            </span>
                          </div>
                        </div>

                        <div className="text-right">
                          <span className="block font-mono text-[9px] tracking-[0.2em] text-slate-500 uppercase">
                            ALLOCATION
                          </span>
                          <span className="font-mono text-sm font-semibold text-[#E2C48E]">
                            {formatPrice(selectedWatch.basePriceUsd)}
                          </span>
                        </div>
                      </div>

                      <div className="mt-3 flex flex-wrap gap-2 border-t border-white/10 pt-3">
                        {WATCHES.map((w) => {
                          const isCurrent = w.id === selectedWatchId;
                          return (
                            <button
                              key={w.id}
                              type="button"
                              onClick={() => setSelectedWatchId(w.id)}
                              className={`cursor-pointer rounded-full border px-3 py-1 font-mono text-[10px] tracking-[0.12em] transition-colors ${
                                isCurrent
                                  ? 'border-[#C9A96E]/65 bg-[#C9A96E]/15 text-[#E2C48E]'
                                  : 'border-white/10 text-slate-400 hover:border-white/25 hover:text-white'
                              }`}
                            >
                              {w.tabNumber} // {w.name.toUpperCase()}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 flex items-center gap-1.5 font-mono text-[10px] tracking-[0.18em] text-slate-400 uppercase">
                          <User className="h-3 w-3 text-[#C9A96E]" />
                          <span>Full Name *</span>
                        </label>
                        <input
                          type="text"
                          value={fullName}
                          onChange={(e) => {
                            setFullName(e.target.value);
                            if (errors.fullName)
                              setErrors((prev) => ({
                                ...prev,
                                fullName: undefined,
                              }));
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
                        <label className="mb-1.5 flex items-center gap-1.5 font-mono text-[10px] tracking-[0.18em] text-slate-400 uppercase">
                          <Mail className="h-3 w-3 text-[#C9A96E]" />
                          <span>Email Address *</span>
                        </label>
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            if (errors.email)
                              setErrors((prev) => ({
                                ...prev,
                                email: undefined,
                              }));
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
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 flex items-center gap-1.5 font-mono text-[10px] tracking-[0.18em] text-slate-400 uppercase">
                          <Phone className="h-3 w-3 text-[#C9A96E]" />
                          <span>Phone Number *</span>
                        </label>
                        <input
                          type="tel"
                          value={phone}
                          onChange={(e) => {
                            setPhone(e.target.value);
                            if (errors.phone)
                              setErrors((prev) => ({
                                ...prev,
                                phone: undefined,
                              }));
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

                      <div>
                        <label className="mb-1.5 flex items-center gap-1.5 font-mono text-[10px] tracking-[0.18em] text-slate-400 uppercase">
                          <MapPin className="h-3 w-3 text-[#C9A96E]" />
                          <span>Preferred Boutique</span>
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
                    </div>

                    <div>
                      <label className="mb-1.5 block font-mono text-[10px] tracking-[0.18em] text-slate-400 uppercase">
                        Engraving / Notes (Optional)
                      </label>
                      <textarea
                        rows={2}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Caseback monogram initials or preferred viewing schedule..."
                        className="w-full rounded-lg border border-white/10 bg-[#05070B] px-3.5 py-2.5 text-xs text-white placeholder:text-slate-600 focus:border-[#C9A96E]/60 focus:outline-none"
                      />
                    </div>

                    <div className="flex items-center justify-end gap-4 border-t border-white/10 pt-4">
                      <button
                        type="button"
                        onClick={onClose}
                        className="cursor-pointer font-mono text-[10px] tracking-[0.18em] text-slate-400 uppercase transition-colors hover:text-white"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="group inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#C9A96E]/60 bg-[#C9A96E]/15 px-6 py-2.5 font-mono text-[10px] font-medium tracking-[0.18em] text-[#E2C48E] uppercase transition-all hover:border-[#E2C48E] hover:bg-[#C9A96E]/25 hover:text-white hover:shadow-[0_0_24px_rgba(201,169,110,0.25)]"
                      >
                        <span>Submit Allocation Request</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
