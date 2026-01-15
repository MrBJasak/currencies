import type { GetCurrencyAPI } from '../api/types';

export type Currency = Pick<GetCurrencyAPI, 'short_code' | 'name' | 'symbol' | 'precision'>;

export interface UseConversionProps {
  fromCurrency: string;
  toCurrency: string;
  amount: string;
}
