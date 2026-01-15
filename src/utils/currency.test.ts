import { describe, it, expect } from 'vitest';
import { mapCurrenciesToOptions, getDisabledOptions } from './currency';
import type { Currency } from '../hooks/types';

describe('currency utils', () => {
  const mockCurrencies: Currency[] = [
    { short_code: 'USD', name: 'US Dollar', symbol: '$', precision: 2 },
    { short_code: 'EUR', name: 'Euro', symbol: '€', precision: 2 },
    { short_code: 'BHD', name: 'Bahraini Dinar', symbol: 'ب.د', precision: 3 },
  ];

  describe('mapCurrenciesToOptions', () => {
    it('should map currencies to select options', () => {
      const options = mapCurrenciesToOptions(mockCurrencies);

      expect(options).toHaveLength(3);
      expect(options[0]).toEqual({
        value: 'USD',
        label: 'USD - US Dollar ($)',
      });
      expect(options[1]).toEqual({
        value: 'EUR',
        label: 'EUR - Euro (€)',
      });
      expect(options[2]).toEqual({
        value: 'BHD',
        label: 'BHD - Bahraini Dinar (ب.د)',
      });
    });

    it('should return empty array for empty input', () => {
      const options = mapCurrenciesToOptions([]);
      expect(options).toEqual([]);
    });
  });

  describe('getDisabledOptions', () => {
    const options = [
      { value: 'USD', label: 'USD - US Dollar ($)' },
      { value: 'EUR', label: 'EUR - Euro (€)' },
      { value: 'BHD', label: 'BHD - Bahraini Dinar (ب.د)' },
    ];

    it('should mark specified option as disabled', () => {
      const result = getDisabledOptions(options, 'EUR');

      expect(result[0].disabled).toBe(false);
      expect(result[1].disabled).toBe(true);
      expect(result[2].disabled).toBe(false);
    });

    it('should handle non-existent disabled value', () => {
      const result = getDisabledOptions(options, 'GBP');

      expect(result.every((opt) => !opt.disabled)).toBe(true);
    });

    it('should not mutate original options', () => {
      const originalOptions = [...options];
      getDisabledOptions(options, 'USD');

      expect(options).toEqual(originalOptions);
    });
  });
});
