import { Input } from '../../common/Input/Input';
import { Select } from '../../common/Select/Select';
import type { CurrencySectionProps } from './types';

export const CurrencySection = ({
  label,
  value,
  options,
  onCurrencyChange,
  amount,
  onAmountChange,
  inputLabel,
  displayValue,
  displayLabel,
}: CurrencySectionProps) => {
  return (
    <div className='flex-1 min-w-0'>
      <Select label={label} value={value} options={options} onChange={onCurrencyChange} />
      {amount !== undefined && onAmountChange && inputLabel && (
        <Input label={inputLabel} value={amount} onChange={onAmountChange} />
      )}
      {displayLabel && displayValue !== undefined && (
        <Input label={displayLabel} value={displayValue} disabled={true} />
      )}
    </div>
  );
};
