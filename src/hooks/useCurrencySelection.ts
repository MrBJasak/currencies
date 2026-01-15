import { useEffect, useState } from 'react';
import type { Currency } from './types';

interface UseCurrencySelectionProps {
  currencies: Currency[];
}

export const useCurrencySelection = ({ currencies }: UseCurrencySelectionProps) => {
  const [fromCurrency, setFromCurrency] = useState<string>('');
  const [toCurrency, setToCurrency] = useState<string>('');

  // Initialize values when currencies become available
  useEffect(() => {
    if (currencies.length > 0 && !fromCurrency && !toCurrency) {
      // Use queueMicrotask to defer state updates to avoid cascading renders
      queueMicrotask(() => {
        setFromCurrency(currencies[0].short_code);
        setToCurrency(currencies[1]?.short_code || currencies[0].short_code);
      });
    }
  }, [currencies, fromCurrency, toCurrency]);

  const handleFromChange = (value: string) => {
    setFromCurrency(value);
    if (value === toCurrency && currencies.length > 1) {
      setToCurrency(fromCurrency);
    }
  };

  const handleToChange = (value: string) => {
    setToCurrency(value);
    if (value === fromCurrency && currencies.length > 1) {
      setFromCurrency(toCurrency);
    }
  };

  const handleSwap = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  return {
    fromCurrency,
    toCurrency,
    handleFromChange,
    handleToChange,
    handleSwap,
  };
};
