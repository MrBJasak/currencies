import type { SelectOption } from '../components/common/Select/types';
import type { Currency } from '../hooks/types';

export const mapCurrenciesToOptions = (currencies: Currency[]): SelectOption[] => {
  return currencies.map((currency) => ({
    value: currency.short_code,
    label: `${currency.short_code} - ${currency.name} (${currency.symbol})`,
  }));
};

export const getDisabledOptions = (options: SelectOption[], disabledValue: string): SelectOption[] => {
  return options.map((option) => ({
    ...option,
    disabled: option.value === disabledValue,
  }));
};
