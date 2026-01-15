import { Input } from '../../common/Input/Input';
import type { ConvertedAmountDisplayProps } from './types';

export const ConvertedAmountDisplay = ({ label, value, isLoading }: ConvertedAmountDisplayProps) => {
  const displayValue = isLoading ? 'Converting...' : value !== null ? value.toFixed(2) : '—';

  return <Input label={label} value={displayValue} disabled={true} placeholder='' />;
};

// TODO: zamient to na inputa i po prostu props przekazac nie che chicldern w currenct section
