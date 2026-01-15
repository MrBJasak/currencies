import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { useCurrencyConverter } from './useCurrencyConverter';
import * as axiosModule from '../api/axios';

vi.mock('../api/axios');

const mockCurrencies = [
  {
    id: 1,
    name: 'US Dollar',
    short_code: 'USD',
    code: '840',
    precision: 2,
    subunit: 100,
    symbol: '$',
    symbol_first: true,
    decimal_mark: '.',
    thousands_separator: ',',
  },
  {
    id: 2,
    name: 'Euro',
    short_code: 'EUR',
    code: '978',
    precision: 2,
    subunit: 100,
    symbol: '€',
    symbol_first: true,
    decimal_mark: ',',
    thousands_separator: '.',
  },
  {
    id: 3,
    name: 'Bahraini Dinar',
    short_code: 'BHD',
    code: '48',
    precision: 3,
    subunit: 1000,
    symbol: 'ب.د',
    symbol_first: true,
    decimal_mark: '.',
    thousands_separator: ',',
  },
];

describe('useCurrencyConverter', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(axiosModule.getCurrencies).mockResolvedValue(mockCurrencies);
  });

  it('should fetch currencies and set initial values', async () => {
    const { result } = renderHook(() => useCurrencyConverter());

    await waitFor(() => {
      expect(result.current.fromCurrency).toBe('USD');
      expect(result.current.toCurrency).toBe('EUR');
    });

    expect(axiosModule.getCurrencies).toHaveBeenCalledTimes(1);
  });

  it('should return correct precision for target currency', async () => {
    const { result } = renderHook(() => useCurrencyConverter());

    await waitFor(() => {
      expect(result.current.toCurrency).toBe('EUR');
    });

    expect(result.current.toCurrencyPrecision).toBe(2);
  });

  it('should update precision when target currency changes', async () => {
    const { result } = renderHook(() => useCurrencyConverter());

    await waitFor(() => {
      expect(result.current.toCurrency).toBe('EUR');
    });

    expect(result.current.toCurrencyPrecision).toBe(2);

    // Change to BHD which has precision 3
    result.current.handleToChange('BHD');

    await waitFor(() => {
      expect(result.current.toCurrencyPrecision).toBe(3);
    });
  });

  it('should handle amount changes', async () => {
    const { result } = renderHook(() => useCurrencyConverter());

    await waitFor(() => {
      expect(result.current.amount).toBe('1');
    });

    // Use act to wrap state updates
    await waitFor(() => {
      result.current.handleAmountChange('100');
    });

    await waitFor(() => {
      expect(result.current.amount).toBe('100');
    });
  });

  it('should swap currencies', async () => {
    const { result } = renderHook(() => useCurrencyConverter());

    await waitFor(() => {
      expect(result.current.fromCurrency).toBe('USD');
      expect(result.current.toCurrency).toBe('EUR');
    });

    result.current.handleSwap();

    await waitFor(() => {
      expect(result.current.fromCurrency).toBe('EUR');
      expect(result.current.toCurrency).toBe('USD');
    });
  });

  it('should validate amount input - only numbers and decimal', async () => {
    const { result } = renderHook(() => useCurrencyConverter());

    await waitFor(() => {
      expect(result.current.amount).toBe('1');
    });

    await waitFor(() => {
      result.current.handleAmountChange('123.45');
    });

    await waitFor(() => {
      expect(result.current.amount).toBe('123.45');
    });

    const previousAmount = result.current.amount;

    await waitFor(() => {
      result.current.handleAmountChange('abc');
    });

    await waitFor(() => {
      expect(result.current.amount).toBe(previousAmount); // Should not update
    });

    await waitFor(() => {
      result.current.handleAmountChange('100.50.25');
    });

    await waitFor(() => {
      expect(result.current.amount).toBe(previousAmount); // Should not update
    });
  });

  it('should return currency options with disabled states', async () => {
    const { result } = renderHook(() => useCurrencyConverter());

    await waitFor(() => {
      expect(result.current.fromCurrencyOptions.length).toBeGreaterThan(0);
      expect(result.current.toCurrency).toBe('EUR');
    });

    // EUR should be disabled in fromCurrencyOptions (since it's selected as toCurrency)
    const eurOption = result.current.fromCurrencyOptions.find((opt) => opt.value === 'EUR');
    expect(eurOption?.disabled).toBe(true);

    // USD should be disabled in toCurrencyOptions (since it's selected as fromCurrency)
    const usdOption = result.current.toCurrencyOptions.find((opt) => opt.value === 'USD');
    expect(usdOption?.disabled).toBe(true);
  });
});

