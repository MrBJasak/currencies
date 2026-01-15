import { useEffect, useState } from 'react';
import { convertCurrency } from '../api/axios';
import type { UseConversionProps } from './types';
import { useDebounce } from './useDebounce';

export const useConversion = ({ fromCurrency, toCurrency, amount }: UseConversionProps) => {
  const [convertedAmount, setConvertedAmount] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const debouncedAmount = useDebounce(amount, 500);

  useEffect(() => {
    const performConversion = async () => {
      if (!fromCurrency || !toCurrency || !debouncedAmount) {
        setConvertedAmount(null);
        return;
      }

      const numAmount = parseFloat(debouncedAmount);
      if (isNaN(numAmount) || numAmount <= 0) {
        setConvertedAmount(null);
        return;
      }

      setIsLoading(true);
      try {
        const result = await convertCurrency(fromCurrency, toCurrency, numAmount);
        setConvertedAmount(result);
      } catch (error) {
        console.error('Conversion error:', error);
        setConvertedAmount(null);
      } finally {
        setIsLoading(false);
      }
    };

    performConversion();
  }, [fromCurrency, toCurrency, debouncedAmount]);

  return {
    convertedAmount,
    isLoading,
  };
};
