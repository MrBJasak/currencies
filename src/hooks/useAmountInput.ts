import { useState } from 'react';

export const useAmountInput = (initialValue: string = '1') => {
  const [amount, setAmount] = useState<string>(initialValue);

  const handleAmountChange = (value: string) => {
    if (value === '' || /^\d*\.?\d*$/.test(value)) {
      setAmount(value);
    }
  };

  return {
    amount,
    handleAmountChange,
  };
};
