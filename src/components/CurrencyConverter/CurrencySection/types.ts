import type { SelectOption } from '../../common/Select/types';

export interface CurrencySectionProps {
  label: string;
  value: string;
  options: SelectOption[];
  onCurrencyChange: (value: string) => void;
  amount?: string;
  onAmountChange?: (value: string) => void;
  inputLabel?: string;
  displayValue?: string;
  displayLabel?: string;
  isDisplayLoading?: boolean;
}
