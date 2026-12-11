import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Box,
  CalendarCheck,
  Check,
  ExternalLink,
  FileText,
  LayoutDashboard,
  LogOut,
  MessageCircle,
  Search,
  Send,
  ShieldCheck,
  Terminal,
  Users,
  X,
} from 'lucide-react';
import { KronosMark } from '../components/KronosMark';
import {
  useAppointments,
  type AppointmentStatus,
} from '../context/AppointmentsContext';
import { useCurrency } from '../context/CurrencyContext';
import { FALLBACK_WATCH_IMAGE, WATCHES } from '../data/watches';
import {
  WHATSAPP_TARGET_DISPLAY,
  WHATSAPP_TARGET_NUMBER,
} from '../utils/whatsapp';

type AdminNavTab =
  | 'dashboard'
  | 'appointments'
  | 'allocations'
  | 'inventory'
  | 'whatsapp'
  | 'clients'
  | 'logs';

type TableFilterTab = 'all' | 'pending' | 'confirmed';

function formatMillionsUsd(amount: number): string {
  return `$${(amount / 1_000_000).toFixed(1)}M USD`;
}

export function Admin() {
  const {
    appointments,
    totalAppointmentsCount,
    pendingCount,
    whatsappDispatchedCount,
    totalAllocatedValueUsd,
    whatsappLogs,
    updateAppointmentStatus,
    getAppointmentWhatsAppUrl,
    sendTestWhatsApp,
  } = useAppointments();
  const { formatPrice } = useCurrency();

  const [activeNav, setActiveNav] = useState<AdminNavTab>('dashboard');
  const [tableFilter, setTableFilter] = useState<TableFilterTab>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredAppointments = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return appointments.filter((item) => {
      if (
        activeNav === 'allocations' &&
        item.serviceType !== 'Allocation Inquiry'
      ) {
        return false;
      }
      if (tableFilter === 'pending' && item.status !== 'Pending') return false;
      if (tableFilter === 'confirmed' && item.status !== 'Confirmed')
        return false;
      if (!q) return true;
      return (
        item.id.toLowerCase().includes(q) ||
        item.clientName.toLowerCase().includes(q) ||
        item.timepieceName.toLowerCase().includes(q) ||
        item.boutique.toLowerCase().includes(q)
      );
    });
  }, [appointments, activeNav, tableFilter, searchQuery]);

  const latestMessagePreview =
    whatsappLogs[0]?.messagePreview ??
    `*KRONOS GENÈVE — NEW BOOKING*\n*Appointment ID:* ${appointments[0]?.id ?? 'KRN-APT-5936'}\n*Client:* ${appointments[0]?.clientName ?? 'Collector'}\n*Timepiece:* ${appointments[0]?.timepieceName ?? 'Chrono Zero'}`;

  const statusBadgeClass = (status: AppointmentStatus) => {
    switch (status) {
      case 'Confirmed':
        return 'border-emerald-500/35 bg-emerald-500/15 text-emerald-300';
      case 'Pending':
        return 'border-amber-500/35 bg-amber-500/15 text-amber-300';
      case 'Completed':
        return 'border-sky-500/35 bg-sky-500/15 text-sky-300';
      case 'Cancelled':
        return 'border-rose-500/35 bg-rose-500/15 text-rose-300';
    }
  };

  const sidebarItems: {
    id: AdminNavTab;
    label: string;
    icon: typeof LayoutDashboard;
    badge?: string | number;
  }[] = [
    { id: 'dashboard', label: 'DASHBOARD', icon: LayoutDashboard },
    {
      id: 'appointments',
      label: 'APPOINTMENTS & BOOKINGS',
      icon: CalendarCheck,
      badge: totalAppointmentsCount,
    },
    {
      id: 'allocations',
      label: 'ALLOCATION REQUESTS',
      icon: FileText,
      badge: appointments.filter((a) => a.serviceType === 'Allocation Inquiry')
        .length,
    },
    { id: 'inventory', label: 'TIMEPIECE INVENTORY (6 MODELS)', icon: Box },
    { id: 'whatsapp', label: 'WHATSAPP & NOTIFICATIONS', icon: MessageCircle },
    { id: 'clients', label: 'CLIENT REGISTRY', icon: Users },
    { id: 'logs', label: 'SYSTEM LOGS', icon: Terminal },
  ];

  return (
    <div className="min-h-screen w-full bg-[#05070B] text-white">
      {/* Top Admin Header Bar */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#06090F]/90 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-[1680px] flex-wrap items-center justify-between gap-4 px-5 py-3.5 md:px-8">
          <div className="flex items-center gap-3">
            <Link to="/" className="group flex items-center gap-3">
              <KronosMark className="h-6 w-6" />
              <span className="font-sans text-sm font-semibold tracking-[0.26em] text-white group-hover:text-[#E2C48E]">
                KRONOS
              </span>
            </Link>
            <span className="hidden font-mono text-[11px] tracking-[0.2em] text-slate-400 sm:inline">
              GENÈVE // ADMINISTRATION ATELIER
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-1.5 font-mono text-[10px] tracking-[0.14em] text-emerald-300">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
              <span>WHATSAPP CONCIERGE: ACTIVE ({WHATSAPP_TARGET_DISPLAY})</span>
            </div>

            <span className="hidden rounded-full border border-white/15 bg-white/[0.03] px-3 py-1.5 font-mono text-[10px] tracking-[0.14em] text-slate-300 md:inline-block">
              [WA.ME LINK API]
            </span>

            <div className="flex items-center gap-2 rounded-full border border-white/10 bg-[#0B0F17] px-3 py-1.5 font-mono text-[10px] text-slate-300">
              <span className="h-2 w-2 rounded-full bg-[#C9A96E]" />
              <span>Admin: Manis</span>
            </div>

            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 font-mono text-[10px] tracking-[0.14em] text-slate-400 uppercase transition-colors hover:border-[#C9A96E]/50 hover:text-white"
            >
              <LogOut className="h-3 w-3" />
              <span>Site</span>
            </Link>
          </div>
        </div>
      </header>

      <div className="mx-auto flex w-full max-w-[1680px] flex-col lg:flex-row">
        {/* Left Navigation Sidebar */}
        <aside className="w-full shrink-0 border-b border-white/10 bg-[#06090F]/55 p-4 lg:min-h-[calc(100vh-57px)] lg:w-64 lg:border-r lg:border-b-0">
          <nav
            aria-label="Admin Navigation"
            className="flex flex-row gap-1.5 overflow-x-auto lg:flex-col"
          >
            {sidebarItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveNav(item.id)}
                  className={`flex shrink-0 cursor-pointer items-center justify-between gap-2.5 rounded-lg border px-3 py-2.5 text-left font-mono text-[10px] tracking-[0.14em] transition-all ${
                    isActive
                      ? 'border-[#C9A96E]/50 bg-[#C9A96E]/12 text-[#E2C48E]'
                      : 'border-transparent text-slate-400 hover:bg-white/[0.03] hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="h-3.5 w-3.5 shrink-0" />
                    <span>{item.label}</span>
                  </span>
                  {item.badge !== undefined && (
                    <span className="rounded bg-white/10 px-1.5 py-0.5 text-[9px] text-slate-200">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Main Workspace */}
        <main className="flex-1 p-5 md:p-8">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="font-sans text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Administrative{' '}
                <span className="font-serif font-normal text-[#E2C48E] italic">
                  Overview
                </span>
              </h1>
              <p className="mt-1 font-mono text-xs text-slate-400">
                Manage private client viewings, allocations, and live WhatsApp
                dispatches ({WHATSAPP_TARGET_DISPLAY})
              </p>
            </div>
          </div>

          {/* Stats Row */}
          <section
            aria-label="Key Administration Metrics"
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
          >
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-xl border border-white/10 bg-[#0B0F17]/80 p-5"
            >
              <span className="block font-mono text-[10px] tracking-[0.2em] text-slate-400 uppercase">
                TOTAL APPOINTMENTS
              </span>
              <span className="mt-2 block font-mono text-3xl font-semibold text-white">
                {totalAppointmentsCount}
              </span>
              <span className="mt-2 block font-mono text-[10px] text-emerald-400">
                +18% this month · Live Sync
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 }}
              className="rounded-xl border border-white/10 bg-[#0B0F17]/80 p-5"
            >
              <span className="block font-mono text-[10px] tracking-[0.2em] text-slate-400 uppercase">
                PENDING CONFIRMATIONS
              </span>
              <span className="mt-2 block font-mono text-3xl font-semibold text-[#E2C48E]">
                {pendingCount}{' '}
                <span className="text-base font-normal text-slate-300">
                  {pendingCount === 1 ? 'Appointment' : 'Appointments'}
                </span>
              </span>
              <span className="mt-2 block font-mono text-[10px] text-amber-300/90">
                Action required
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="rounded-xl border border-white/10 bg-[#0B0F17]/80 p-5"
            >
              <span className="block font-mono text-[10px] tracking-[0.2em] text-slate-400 uppercase">
                WHATSAPP DISPATCHES
              </span>
              <span className="mt-2 block font-mono text-3xl font-semibold text-emerald-300">
                {whatsappDispatchedCount} Sent
              </span>
              <span className="mt-2 block font-mono text-[10px] text-slate-400">
                to {WHATSAPP_TARGET_DISPLAY}
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="rounded-xl border border-white/10 bg-[#0B0F17]/80 p-5"
            >
              <span className="block font-mono text-[10px] tracking-[0.2em] text-slate-400 uppercase">
                TOTAL ALLOCATED VALUE
              </span>
              <span className="mt-2 block font-mono text-3xl font-semibold text-white">
                {formatMillionsUsd(totalAllocatedValueUsd)}
              </span>
              <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-[#C9A96E] to-[#E2C48E]" />
              </div>
            </motion.div>
          </section>

          {/* Main Dashboard Grid */}
          <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-[1.65fr_0.85fr]">
            {/* Left Main Panel */}
            <div className="space-y-6">
              {activeNav === 'inventory' ? (
                <section className="rounded-2xl border border-white/10 bg-[#0B0F17]/80 p-6">
                  <h2 className="font-sans text-lg font-semibold text-white">
                    Timepiece Inventory (6 Distinct Models)
                  </h2>
                  <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
                    {WATCHES.map((watch) => (
                      <Link
                        key={watch.id}
                        to={`/timepieces/${watch.id}`}
                        className="group rounded-xl border border-white/10 bg-[#05070B] p-4 transition-colors hover:border-[#C9A96E]/55"
                      >
                        <img
                          src={watch.image}
                          alt={watch.name}
                          onError={(e) => {
                            e.currentTarget.src = FALLBACK_WATCH_IMAGE;
                          }}
                          className="h-36 w-full rounded-lg object-cover"
                        />
                        <span className="mt-3 block font-mono text-[10px] text-[#C9A96E]">
                          {watch.referenceCode} · {watch.category}
                        </span>
                        <span className="mt-0.5 block font-sans text-sm font-semibold text-white group-hover:text-[#E2C48E]">
                          {watch.name}
                        </span>
                        <span className="mt-1 block font-mono text-xs text-slate-400">
                          {formatPrice(watch.basePriceUsd)}
                        </span>
                      </Link>
                    ))}
                  </div>
                </section>
              ) : activeNav === 'logs' || activeNav === 'whatsapp' ? (
                <section className="rounded-2xl border border-white/10 bg-[#0B0F17]/80 p-6">
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
                    <div>
                      <h2 className="font-sans text-lg font-semibold text-white">
                        WhatsApp Concierge Dispatch Logs
                      </h2>
                      <p className="mt-0.5 font-mono text-xs text-slate-400">
                        Live wa.me/{WHATSAPP_TARGET_NUMBER} routing trail
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={sendTestWhatsApp}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-emerald-500/55 bg-emerald-500/15 px-4 py-2 font-mono text-[10px] tracking-[0.16em] text-emerald-200 uppercase hover:bg-emerald-500/25 hover:text-white"
                    >
                      <Send className="h-3 w-3" />
                      <span>Test WhatsApp to {WHATSAPP_TARGET_NUMBER}</span>
                    </button>
                  </div>
                  <div className="mt-4 space-y-3 font-mono text-xs">
                    {whatsappLogs.map((entry) => (
                      <div
                        key={entry.id}
                        className="rounded-lg border border-white/[0.07] bg-[#05070B] p-4 text-slate-300"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-[10px] text-emerald-400">
                            {new Date(entry.timestamp).toLocaleString()}
                          </span>
                          <a
                            href={entry.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[10px] text-[#E2C48E] hover:underline"
                          >
                            <span>Open in WhatsApp</span>
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        </div>
                        <pre className="mt-2 whitespace-pre-wrap font-mono text-[11px] leading-relaxed text-slate-300">
                          {entry.messagePreview}
                        </pre>
                      </div>
                    ))}
                  </div>
                </section>
              ) : activeNav === 'clients' ? (
                <section className="rounded-2xl border border-white/10 bg-[#0B0F17]/80 p-6">
                  <h2 className="font-sans text-lg font-semibold text-white">
                    Collector & Client Registry
                  </h2>
                  <div className="mt-4 divide-y divide-white/10">
                    {appointments.map((apt) => (
                      <div
                        key={apt.id}
                        className="flex flex-wrap items-center justify-between gap-3 py-3"
                      >
                        <div>
                          <span className="block font-sans text-sm font-medium text-white">
                            {apt.clientName}
                          </span>
                          <span className="block font-mono text-[11px] text-slate-400">
                            {apt.email} · {apt.phone}
                          </span>
                        </div>
                        <span className="font-mono text-xs text-[#E2C48E]">
                          {apt.boutique} · {apt.timepieceName}
                        </span>
                      </div>
                    ))}
                  </div>
                </section>
              ) : (
                /* Default Live Bookings Table */
                <section className="overflow-hidden rounded-2xl border border-white/10 bg-[#0B0F17]/80">
                  <div className="flex flex-col justify-between gap-4 border-b border-white/10 p-5 sm:flex-row sm:items-center">
                    <div>
                      <h2 className="font-sans text-lg font-semibold text-white">
                        Live Bookings & Appointment Management
                      </h2>
                      <p className="mt-0.5 font-mono text-[11px] text-slate-400">
                        Auto-syncing Concierge & Hero reservations with WhatsApp
                        ({WHATSAPP_TARGET_DISPLAY})
                      </p>
                    </div>

                    <div className="relative">
                      <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search client, ID, boutique..."
                        className="w-full rounded-lg border border-white/10 bg-[#05070B] py-2 pr-3 pl-9 font-mono text-xs text-white placeholder:text-slate-600 focus:border-[#C9A96E]/60 focus:outline-none sm:w-64"
                      />
                    </div>
                  </div>

                  {/* Table Filter Tabs */}
                  <div className="flex items-center gap-6 border-b border-white/10 px-5 pt-3">
                    {(
                      [
                        { id: 'all', label: 'Live Bookings' },
                        { id: 'pending', label: 'Pending' },
                        { id: 'confirmed', label: 'Confirmed' },
                      ] as const
                    ).map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setTableFilter(tab.id)}
                        className={`cursor-pointer border-b-2 pb-2.5 font-mono text-[11px] tracking-[0.12em] transition-colors ${
                          tableFilter === tab.id
                            ? 'border-[#C9A96E] text-[#E2C48E]'
                            : 'border-transparent text-slate-400 hover:text-white'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse text-left">
                      <thead>
                        <tr className="border-b border-white/10 bg-[#06090F] font-mono text-[10px] tracking-[0.18em] text-slate-500 uppercase">
                          <th className="px-4 py-3">ID</th>
                          <th className="px-4 py-3">CLIENT</th>
                          <th className="px-4 py-3">TIMEPIECE</th>
                          <th className="px-4 py-3">BOUTIQUE</th>
                          <th className="px-4 py-3">DATE & TIME</th>
                          <th className="px-4 py-3">WHATSAPP STATUS</th>
                          <th className="px-4 py-3">STATUS</th>
                          <th className="px-4 py-3 text-right">ACTIONS</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/[0.06] text-xs">
                        {filteredAppointments.map((apt) => (
                          <tr
                            key={apt.id}
                            className="transition-colors hover:bg-white/[0.02]"
                          >
                            <td className="px-4 py-3.5 font-mono text-[11px] text-slate-300">
                              {apt.id}
                            </td>
                            <td className="px-4 py-3.5">
                              <span className="block font-medium text-white">
                                {apt.clientName}
                              </span>
                              <span className="block font-mono text-[10px] text-slate-500">
                                {apt.serviceType}
                              </span>
                            </td>
                            <td className="px-4 py-3.5 font-sans text-slate-200">
                              {apt.timepieceName}
                            </td>
                            <td className="px-4 py-3.5 font-mono text-[11px] text-slate-300">
                              {apt.boutique}
                            </td>
                            <td className="px-4 py-3.5 font-mono text-[11px] text-slate-400">
                              {apt.dateTime}
                            </td>
                            <td className="px-4 py-3.5">
                              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300">
                                WhatsApp Ready ✓
                              </span>
                            </td>
                            <td className="px-4 py-3.5">
                              <span
                                className={`inline-block rounded-full border px-2.5 py-0.5 font-mono text-[10px] ${statusBadgeClass(apt.status)}`}
                              >
                                {apt.status}
                              </span>
                            </td>
                            <td className="px-4 py-3.5 text-right">
                              <div className="inline-flex flex-wrap items-center justify-end gap-1.5">
                                <a
                                  href={getAppointmentWhatsAppUrl(apt)}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 rounded border border-emerald-500/40 bg-emerald-500/12 px-2.5 py-1 font-mono text-[10px] text-emerald-300 transition-colors hover:bg-emerald-500/25 hover:text-white"
                                >
                                  <MessageCircle className="h-3 w-3" />
                                  <span>Open WhatsApp</span>
                                </a>
                                {apt.status !== 'Confirmed' && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      updateAppointmentStatus(
                                        apt.id,
                                        'Confirmed'
                                      )
                                    }
                                    className="inline-flex cursor-pointer items-center gap-1 rounded border border-[#C9A96E]/45 bg-[#C9A96E]/10 px-2.5 py-1 font-mono text-[10px] text-[#E2C48E] transition-colors hover:bg-[#C9A96E]/20"
                                  >
                                    <Check className="h-3 w-3" />
                                    <span>Confirm</span>
                                  </button>
                                )}
                                {apt.status !== 'Cancelled' && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      updateAppointmentStatus(
                                        apt.id,
                                        'Cancelled'
                                      )
                                    }
                                    className="inline-flex cursor-pointer items-center gap-1 rounded border border-rose-500/35 bg-rose-500/10 px-2.5 py-1 font-mono text-[10px] text-rose-300 transition-colors hover:bg-rose-500/20"
                                  >
                                    <X className="h-3 w-3" />
                                    <span>Cancel</span>
                                  </button>
                                )}
                              </div>
                            </td>
                          </tr>
                        ))}

                        {filteredAppointments.length === 0 && (
                          <tr>
                            <td
                              colSpan={8}
                              className="px-4 py-10 text-center font-mono text-xs text-slate-500"
                            >
                              No appointments match your current filter.
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </section>
              )}
            </div>

            {/* Right Column: WhatsApp Routing Widget + Watch Inventory Mini-Grid */}
            <aside className="space-y-6">
              {/* WhatsApp Routing Control Widget */}
              <div className="rounded-2xl border border-white/10 bg-[#0B0F17]/80 p-5">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <span className="font-mono text-[11px] font-semibold tracking-[0.16em] text-white uppercase">
                    WHATSAPP CONCIERGE ROUTING
                  </span>
                  <ShieldCheck className="h-4 w-4 text-emerald-400" />
                </div>

                <div className="mt-4 space-y-3">
                  <div>
                    <span className="block font-mono text-[10px] tracking-[0.16em] text-slate-500 uppercase">
                      Target Number
                    </span>
                    <span className="mt-0.5 block font-mono text-lg font-semibold text-white">
                      {WHATSAPP_TARGET_DISPLAY}
                    </span>
                  </div>

                  <div>
                    <span className="block font-mono text-[10px] tracking-[0.16em] text-slate-500 uppercase">
                      Status
                    </span>
                    <span className="mt-0.5 inline-flex items-center gap-1.5 font-mono text-xs text-emerald-400">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      Active • wa.me/{WHATSAPP_TARGET_NUMBER}
                    </span>
                  </div>

                  <div>
                    <span className="mb-1.5 block font-mono text-[10px] tracking-[0.16em] text-slate-500 uppercase">
                      Latest Booking Payload
                    </span>
                    <pre className="max-h-40 overflow-y-auto whitespace-pre-wrap rounded-lg border border-white/10 bg-[#05070B] p-3 font-mono text-[10px] leading-relaxed text-slate-300">
                      {latestMessagePreview}
                    </pre>
                  </div>

                  <button
                    type="button"
                    onClick={sendTestWhatsApp}
                    className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-emerald-500/55 bg-emerald-500/15 px-4 py-2.5 font-mono text-[11px] font-medium tracking-[0.14em] text-emerald-200 transition-all hover:border-emerald-400 hover:bg-emerald-500/25 hover:text-white"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>Test WhatsApp to {WHATSAPP_TARGET_NUMBER}</span>
                  </button>
                </div>
              </div>

              {/* Watch Inventory Mini-Grid */}
              <div className="rounded-2xl border border-white/10 bg-[#0B0F17]/80 p-5">
                <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
                  <span className="font-mono text-[11px] font-semibold tracking-[0.16em] text-white uppercase">
                    TIMEPIECE ASSETS (6 MODELS)
                  </span>
                  <Link
                    to="/timepieces"
                    className="font-mono text-[10px] text-[#C9A96E] hover:text-white"
                  >
                    CATALOG →
                  </Link>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  {WATCHES.map((watch) => (
                    <Link
                      key={watch.id}
                      to={`/timepieces/${watch.id}`}
                      className="group flex flex-col items-center rounded-xl border border-white/10 bg-[#05070B] p-2.5 text-center transition-colors hover:border-[#C9A96E]/55"
                    >
                      <img
                        src={watch.image}
                        alt={watch.name}
                        onError={(e) => {
                          e.currentTarget.src = FALLBACK_WATCH_IMAGE;
                        }}
                        className="h-16 w-16 rounded-lg object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <span className="mt-2 line-clamp-1 font-sans text-[11px] font-medium text-white group-hover:text-[#E2C48E]">
                        {watch.name}
                      </span>
                      <span className="font-mono text-[9px] text-slate-500">
                        {watch.referenceCode}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </main>
      </div>
    </div>
  );
}

export default Admin;
