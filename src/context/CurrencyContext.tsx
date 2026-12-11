import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';

export type CurrencyCode = 'USD' | 'EUR' | 'CHF' | 'INR';

export interface CurrencyConfig {
  code: CurrencyCode;
  navLabel: string;
  dropdownLabel: string;
  symbol: string;
  rate: number;
  locale: string;
}

export const CURRENCIES: readonly CurrencyConfig[] = [
  {
    code: 'USD',
    navLabel: 'EN / USD',
    dropdownLabel: 'USD ($)',
    symbol: '$',
    rate: 1,
    locale: 'en-US',
  },
  {
    code: 'EUR',
    navLabel: 'EN / EUR',
    dropdownLabel: 'EUR (€)',
    symbol: '€',
    rate: 0.92,
    locale: 'en-US',
  },
  {
    code: 'CHF',
    navLabel: 'EN / CHF',
    dropdownLabel: 'CHF (CHF)',
    symbol: 'CHF',
    rate: 0.88,
    locale: 'en-US',
  },
  {
    code: 'INR',
    navLabel: 'EN / INR',
    dropdownLabel: 'INR (₹)',
    symbol: '₹',
    rate: 84.5,
    locale: 'en-IN',
  },
];

interface CurrencyContextValue {
  currency: CurrencyCode;
  setCurrency: (code: CurrencyCode) => void;
  currentConfig: CurrencyConfig;
  formatPrice: (baseUsdAmount: number) => string;
}

const CurrencyContext = createContext<CurrencyContextValue | undefined>(undefined);

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrency] = useState<CurrencyCode>('USD');

  const value = useMemo<CurrencyContextValue>(() => {
    const currentConfig =
      CURRENCIES.find((c) => c.code === currency) ?? CURRENCIES[0];

    const formatPrice = (baseUsdAmount: number): string => {
      const converted = Math.round(baseUsdAmount * currentConfig.rate);
      const formattedNumber = new Intl.NumberFormat(currentConfig.locale, {
        maximumFractionDigits: 0,
      }).format(converted);

      if (currentConfig.code === 'CHF') {
        return `CHF ${formattedNumber}`;
      }
      return `${currentConfig.symbol}${formattedNumber}`;
    };

    return {
      currency,
      setCurrency,
      currentConfig,
      formatPrice,
    };
  }, [currency]);

  return (
    <CurrencyContext.Provider value={value}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency(): CurrencyContextValue {
  const ctx = useContext(CurrencyContext);
  if (!ctx) {
    throw new Error('useCurrency must be used within a CurrencyProvider');
  }
  return ctx;
}
