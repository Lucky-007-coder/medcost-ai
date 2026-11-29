import React, { createContext, useContext, useState, useEffect } from 'react';

export const USD_TO_INR_RATE = 92.99;

const CurrencyContext = createContext({
  currency: 'USD',
  setCurrency: () => {},
  isINR: false,
  symbol: '$',
  rate: 1,
  convert: (val) => Number(val) || 0,
  formatCurrency: (val) => `$${(Number(val) || 0).toFixed(2)}`,
  formatSignedCurrency: (val) => `$${(Number(val) || 0).toFixed(2)}`
});

export function CurrencyProvider({ children }) {
  const [currency, setCurrency] = useState(() => {
    try {
      const saved = localStorage.getItem('medcost_currency');
      return saved === 'INR' ? 'INR' : 'USD';
    } catch {
      return 'USD';
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('medcost_currency', currency);
    } catch {}
  }, [currency]);

  const isINR = currency === 'INR';
  const symbol = isINR ? '₹' : '$';
  const rate = isINR ? USD_TO_INR_RATE : 1;

  const convert = (usdAmount) => {
    const num = Number(usdAmount);
    if (!Number.isFinite(num)) return 0;
    return num * rate;
  };

  const formatCurrency = (usdAmount, decimals = 2) => {
    const converted = convert(usdAmount);
    const absVal = Math.abs(converted);
    const formatted = absVal.toLocaleString(isINR ? 'en-IN' : 'en-US', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    });
    return converted < 0 ? `-${symbol}${formatted}` : `${symbol}${formatted}`;
  };

  const formatSignedCurrency = (usdAmount, decimals = 2) => {
    const converted = convert(usdAmount);
    const absVal = Math.abs(converted);
    const formatted = absVal.toLocaleString(isINR ? 'en-IN' : 'en-US', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    });
    if (converted > 0) return `+${symbol}${formatted}`;
    if (converted < 0) return `-${symbol}${formatted}`;
    return `${symbol}${formatted}`;
  };

  return (
    <CurrencyContext.Provider
      value={{
        currency,
        setCurrency,
        isINR,
        symbol,
        rate,
        convert,
        formatCurrency,
        formatSignedCurrency
      }}
    >
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  return useContext(CurrencyContext);
}
