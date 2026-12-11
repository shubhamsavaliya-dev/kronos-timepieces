import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, ExternalLink, MessageCircle, X } from 'lucide-react';
import { WATCHES, type WatchId } from '../data/watches';
import {
  WHATSAPP_TARGET_DISPLAY,
  buildWhatsAppBookingUrl,
  formatWhatsAppBookingMessage,
  sendWhatsAppBooking,
  type WhatsAppBookingPayload,
} from '../utils/whatsapp';

export type AppointmentStatus =
  | 'Pending'
  | 'Confirmed'
  | 'Completed'
  | 'Cancelled';

export interface AppointmentRecord {
  id: string;
  clientName: string;
  email: string;
  phone: string;
  watchId: WatchId;
  timepieceName: string;
  referenceCode: string;
  boutique: string;
  serviceType: string;
  dateTime: string;
  notes?: string;
  priceUsd: number;
  whatsappTarget: string;
  status: AppointmentStatus;
  createdAt: string;
}

export interface WhatsAppDispatchLog {
  id: string;
  messagePreview: string;
  url: string;
  timestamp: string;
}

export interface NewAppointmentInput {
  id: string;
  clientName: string;
  email: string;
  phone: string;
  watchId: WatchId;
  boutique: string;
  serviceType: string;
  dateTime: string;
  notes?: string;
}

export interface CreatedAppointmentResult {
  record: AppointmentRecord;
  whatsappUrl: string;
}

interface AppointmentsContextValue {
  appointments: AppointmentRecord[];
  totalAppointmentsCount: number;
  pendingCount: number;
  whatsappDispatchedCount: number;
  totalAllocatedValueUsd: number;
  whatsappLogs: WhatsAppDispatchLog[];
  createAppointment: (input: NewAppointmentInput) => CreatedAppointmentResult;
  updateAppointmentStatus: (id: string, status: AppointmentStatus) => void;
  getAppointmentWhatsAppUrl: (record: AppointmentRecord) => string;
  sendTestWhatsApp: () => string;
}

const STORAGE_KEY_APPOINTMENTS = 'kronos_appointments';
const STORAGE_KEY_WHATSAPP_COUNT = 'kronos_admin_whatsapp_count_v1';
const STORAGE_KEY_LOGS = 'kronos_admin_whatsapp_logs_v1';

const HISTORICAL_APPOINTMENTS_OFFSET = 119;
const INITIAL_WHATSAPP_COUNT = 124;

const INITIAL_APPOINTMENTS: AppointmentRecord[] = [
  {
    id: 'KRN-APT-5936',
    clientName: 'Vikram Oberoi',
    email: 'v.oberoi@obsidian-cap.in',
    phone: '+91 98201 44110',
    watchId: 'obsidian-monopusher',
    timepieceName: 'Obsidian Monopusher',
    referenceCode: 'M-880R',
    boutique: 'Dubai',
    serviceType: 'Private Salon Viewing',
    dateTime: '2026-05-27 14:00',
    priceUsd: 210000,
    whatsappTarget: WHATSAPP_TARGET_DISPLAY,
    status: 'Confirmed',
    createdAt: '2026-05-24T09:15:00Z',
  },
  {
    id: 'KRN-APT-5935',
    clientName: 'Rajesh Mehta',
    email: 'rmehta@mehtaholdings.in',
    phone: '+91 98111 77230',
    watchId: 'chrono-zero',
    timepieceName: 'Chrono Zero',
    referenceCode: 'K-904X',
    boutique: 'Mumbai',
    serviceType: 'Allocation Inquiry',
    dateTime: '2026-05-27 11:30',
    priceUsd: 148000,
    whatsappTarget: WHATSAPP_TARGET_DISPLAY,
    status: 'Confirmed',
    createdAt: '2026-05-24T08:40:00Z',
  },
  {
    id: 'KRN-APT-5934',
    clientName: 'Elena Rostova',
    email: 'e.rostova@geneva-priv.ch',
    phone: '+41 22 710 88 12',
    watchId: 'eclipse-tourbillon',
    timepieceName: 'Eclipse Tourbillon',
    referenceCode: 'E-720T',
    boutique: 'Geneva',
    serviceType: 'Bespoke Commission',
    dateTime: '2026-05-26 16:45',
    priceUsd: 185000,
    whatsappTarget: WHATSAPP_TARGET_DISPLAY,
    status: 'Pending',
    createdAt: '2026-05-23T17:10:00Z',
  },
  {
    id: 'KRN-APT-5933',
    clientName: 'Marcus Vance',
    email: 'mvance@zurich-partners.ch',
    phone: '+41 44 580 22 09',
    watchId: 'vanguard-gmt',
    timepieceName: 'Vanguard GMT',
    referenceCode: 'V-640G',
    boutique: 'Zurich',
    serviceType: 'Private Salon Viewing',
    dateTime: '2026-05-26 10:15',
    priceUsd: 156000,
    whatsappTarget: WHATSAPP_TARGET_DISPLAY,
    status: 'Completed',
    createdAt: '2026-05-22T14:25:00Z',
  },
  {
    id: 'KRN-APT-5932',
    clientName: 'Aiko Tanaka',
    email: 'a.tanaka@ginza-atelier.jp',
    phone: '+81 3 5550 9120',
    watchId: 'aether-skeleton',
    timepieceName: 'Aether Skeleton',
    referenceCode: 'A-318K',
    boutique: 'Tokyo',
    serviceType: 'Private Salon Viewing',
    dateTime: '2026-05-25 15:30',
    priceUsd: 134000,
    whatsappTarget: WHATSAPP_TARGET_DISPLAY,
    status: 'Completed',
    createdAt: '2026-05-21T11:05:00Z',
  },
];

function toWhatsAppPayload(record: AppointmentRecord): WhatsAppBookingPayload {
  return {
    id: record.id,
    serviceType: record.serviceType,
    clientName: record.clientName,
    phone: record.phone,
    email: record.email,
    timepiece: `${record.timepieceName} (${record.referenceCode})`,
    boutique: record.boutique,
    dateTime: record.dateTime,
    notes: record.notes,
  };
}

const INITIAL_LOGS: WhatsAppDispatchLog[] = [
  {
    id: 'wa-log-1',
    messagePreview: formatWhatsAppBookingMessage(
      toWhatsAppPayload(INITIAL_APPOINTMENTS[0])
    ),
    url: buildWhatsAppBookingUrl(toWhatsAppPayload(INITIAL_APPOINTMENTS[0])),
    timestamp: '2026-05-24T09:15:02Z',
  },
];

const AppointmentsContext = createContext<AppointmentsContextValue | undefined>(
  undefined
);

function loadStoredJson<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function AppointmentsProvider({ children }: { children: ReactNode }) {
  const [appointments, setAppointments] = useState<AppointmentRecord[]>(() =>
    loadStoredJson<AppointmentRecord[]>(
      STORAGE_KEY_APPOINTMENTS,
      INITIAL_APPOINTMENTS
    )
  );

  const [whatsappDispatchedCount, setWhatsappDispatchedCount] = useState<number>(
    () =>
      loadStoredJson<number>(
        STORAGE_KEY_WHATSAPP_COUNT,
        INITIAL_WHATSAPP_COUNT
      )
  );

  const [whatsappLogs, setWhatsappLogs] = useState<WhatsAppDispatchLog[]>(() =>
    loadStoredJson<WhatsAppDispatchLog[]>(STORAGE_KEY_LOGS, INITIAL_LOGS)
  );

  const [toast, setToast] = useState<{
    id: string;
    title: string;
    detail: string;
    url: string;
  } | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY_APPOINTMENTS,
        JSON.stringify(appointments)
      );
    } catch {
      // Ignore quota errors
    }
  }, [appointments]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY_WHATSAPP_COUNT,
        JSON.stringify(whatsappDispatchedCount)
      );
    } catch {
      // Ignore quota errors
    }
  }, [whatsappDispatchedCount]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY_LOGS,
        JSON.stringify(whatsappLogs)
      );
    } catch {
      // Ignore quota errors
    }
  }, [whatsappLogs]);

  // Cross-tab localStorage sync
  useEffect(() => {
    const handleStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY_APPOINTMENTS && event.newValue) {
        try {
          setAppointments(JSON.parse(event.newValue) as AppointmentRecord[]);
        } catch {
          // ignore
        }
      }
      if (event.key === STORAGE_KEY_WHATSAPP_COUNT && event.newValue) {
        try {
          setWhatsappDispatchedCount(JSON.parse(event.newValue) as number);
        } catch {
          // ignore
        }
      }
      if (event.key === STORAGE_KEY_LOGS && event.newValue) {
        try {
          setWhatsappLogs(JSON.parse(event.newValue) as WhatsAppDispatchLog[]);
        } catch {
          // ignore
        }
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const showWhatsAppToast = useCallback(
    (title: string, detail: string, url: string) => {
      const toastId = `${Date.now()}`;
      setToast({ id: toastId, title, detail, url });
      window.setTimeout(() => {
        setToast((current) => (current?.id === toastId ? null : current));
      }, 6500);
    },
    []
  );

  const getAppointmentWhatsAppUrl = useCallback(
    (record: AppointmentRecord): string => {
      return buildWhatsAppBookingUrl(toWhatsAppPayload(record));
    },
    []
  );

  const createAppointment = useCallback(
    (input: NewAppointmentInput): CreatedAppointmentResult => {
      const watch =
        WATCHES.find((w) => w.id === input.watchId) ?? WATCHES[0];

      const record: AppointmentRecord = {
        id: input.id,
        clientName: input.clientName,
        email: input.email,
        phone: input.phone,
        watchId: watch.id,
        timepieceName: watch.name,
        referenceCode: watch.referenceCode,
        boutique: input.boutique,
        serviceType: input.serviceType,
        dateTime: input.dateTime,
        notes: input.notes,
        priceUsd: watch.basePriceUsd,
        whatsappTarget: WHATSAPP_TARGET_DISPLAY,
        status: 'Pending',
        createdAt: new Date().toISOString(),
      };

      const payload = toWhatsAppPayload(record);
      const whatsappUrl = sendWhatsAppBooking(payload);

      setAppointments((prev) => [record, ...prev]);
      setWhatsappDispatchedCount((prev) => prev + 1);
      setWhatsappLogs((prev) => [
        {
          id: `${Date.now()}`,
          messagePreview: formatWhatsAppBookingMessage(payload),
          url: whatsappUrl,
          timestamp: new Date().toISOString(),
        },
        ...prev.slice(0, 24),
      ]);

      showWhatsAppToast(
        `WhatsApp booking dispatch ready (${WHATSAPP_TARGET_DISPLAY}) ✓`,
        `${record.id} · ${record.clientName} — ${record.timepieceName}`,
        whatsappUrl
      );

      return { record, whatsappUrl };
    },
    [showWhatsAppToast]
  );

  const updateAppointmentStatus = useCallback(
    (id: string, status: AppointmentStatus) => {
      setAppointments((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status } : item))
      );
    },
    []
  );

  const sendTestWhatsApp = useCallback((): string => {
    const testId = `KRN-TEST-${Math.floor(1000 + Math.random() * 9000)}`;
    const payload: WhatsAppBookingPayload = {
      id: testId,
      serviceType: 'Private Salon Viewing (Test)',
      clientName: 'Admin Diagnostic',
      phone: WHATSAPP_TARGET_DISPLAY,
      email: 'concierge@kronos-horlogerie.ch',
      timepiece: 'Chrono Zero (K-904X)',
      boutique: 'Geneva',
      dateTime: new Date().toISOString().slice(0, 16).replace('T', ' '),
      notes: 'WhatsApp wa.me concierge connectivity verification',
    };

    const url = sendWhatsAppBooking(payload);
    setWhatsappDispatchedCount((prev) => prev + 1);
    setWhatsappLogs((prev) => [
      {
        id: `${Date.now()}`,
        messagePreview: formatWhatsAppBookingMessage(payload),
        url,
        timestamp: new Date().toISOString(),
      },
      ...prev.slice(0, 24),
    ]);

    showWhatsAppToast(
      `WhatsApp test message opened for ${WHATSAPP_TARGET_DISPLAY} ✓`,
      `Test transmission ${testId} ready in WhatsApp`,
      url
    );

    return url;
  }, [showWhatsAppToast]);

  const value = useMemo<AppointmentsContextValue>(() => {
    const totalAppointmentsCount =
      HISTORICAL_APPOINTMENTS_OFFSET + appointments.length;
    const pendingCount = appointments.filter(
      (item) => item.status === 'Pending'
    ).length;

    const addedValue = appointments
      .slice(0, Math.max(0, appointments.length - INITIAL_APPOINTMENTS.length))
      .filter((a) => a.status !== 'Cancelled')
      .reduce((acc, item) => acc + item.priceUsd, 0);

    return {
      appointments,
      totalAppointmentsCount,
      pendingCount,
      whatsappDispatchedCount,
      totalAllocatedValueUsd: 21800000 + addedValue,
      whatsappLogs,
      createAppointment,
      updateAppointmentStatus,
      getAppointmentWhatsAppUrl,
      sendTestWhatsApp,
    };
  }, [
    appointments,
    whatsappDispatchedCount,
    whatsappLogs,
    createAppointment,
    updateAppointmentStatus,
    getAppointmentWhatsAppUrl,
    sendTestWhatsApp,
  ]);

  return (
    <AppointmentsContext.Provider value={value}>
      {children}

      {/* Global Live WhatsApp Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            role="status"
            aria-live="polite"
            className="fixed right-5 bottom-5 z-[70] flex max-w-md items-start gap-3 rounded-xl border border-emerald-500/40 bg-[#080D15]/95 px-4 py-3.5 shadow-[0_18px_50px_rgba(0,0,0,0.85)] backdrop-blur-xl"
          >
            <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-emerald-500/40 bg-emerald-500/15 text-emerald-400">
              <MessageCircle className="h-3.5 w-3.5" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="flex items-center gap-1.5 font-mono text-[11px] font-medium text-emerald-300">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                <span>{toast.title}</span>
              </p>
              <p className="mt-1 truncate font-mono text-[10px] text-slate-400">
                {toast.detail}
              </p>
              <a
                href={toast.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1 font-mono text-[10px] text-[#E2C48E] underline-offset-2 hover:underline"
              >
                <span>Open WhatsApp Chat</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
            <button
              type="button"
              onClick={() => setToast(null)}
              className="cursor-pointer rounded p-1 text-slate-500 transition-colors hover:text-white"
              aria-label="Dismiss notification"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </AppointmentsContext.Provider>
  );
}

export function useAppointments(): AppointmentsContextValue {
  const ctx = useContext(AppointmentsContext);
  if (!ctx) {
    throw new Error(
      'useAppointments must be used within an AppointmentsProvider'
    );
  }
  return ctx;
}
