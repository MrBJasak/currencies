import { useMemo } from 'react';
import type { SelectOption } from '../components/common/Select/types';
import { getDisabledOptions, mapCurrenciesToOptions } from '../utils/currency';
import type { Currency } from './types';

interface UseCurrencyOptionsProps {
  currencies: Currency[];
  fromCurrency: string;
  toCurrency: string;
}

export const useCurrencyOptions = ({ currencies, fromCurrency, toCurrency }: UseCurrencyOptionsProps) => {
  const currencyOptions: SelectOption[] = useMemo(() => mapCurrenciesToOptions(currencies), [currencies]);

  const fromCurrencyOptions = useMemo(
    () => getDisabledOptions(currencyOptions, toCurrency),
    [currencyOptions, toCurrency],
  );

  const toCurrencyOptions = useMemo(
    () => getDisabledOptions(currencyOptions, fromCurrency),
    [currencyOptions, fromCurrency],
  );

  return {
    fromCurrencyOptions,
    toCurrencyOptions,
  };
};
