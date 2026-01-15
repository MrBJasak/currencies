import { useEffect, useState } from 'react';
import { getCurrencies } from '../api/axios';
import type { Currency } from './types';

export const useCurrencies = () => {
  const [currencies, setCurrencies] = useState<Currency[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    getCurrencies()
      .then((data) => {
        const currencyList = data.map((curr) => ({
          short_code: curr.short_code,
          name: curr.name,
          symbol: curr.symbol,
          precision: curr.precision,
        }));
        setCurrencies(currencyList);
        setError(null);
      })
      .catch((err) => {
        setError(err);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, []);

  return { currencies, isLoading, error };
};
