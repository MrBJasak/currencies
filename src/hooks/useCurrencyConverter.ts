import { useAmountInput } from './useAmountInput';
import { useCurrencies } from './useCurrencies';
import { useCurrencyOptions } from './useCurrencyOptions';
import { useCurrencySelection } from './useCurrencySelection';

export const useCurrencyConverter = () => {
  const { currencies, isLoading: currenciesLoading, error } = useCurrencies();
  const { fromCurrency, toCurrency, handleFromChange, handleToChange, handleSwap } = useCurrencySelection({
    currencies,
  });
  const { fromCurrencyOptions, toCurrencyOptions } = useCurrencyOptions({ currencies, fromCurrency, toCurrency });
  const { amount, handleAmountChange } = useAmountInput();

  const toCurrencyPrecision = currencies.find((c) => c.short_code === toCurrency)?.precision ?? 2;

  return {
    fromCurrency,
    toCurrency,
    amount,
    fromCurrencyOptions,
    toCurrencyOptions,
    handleFromChange,
    handleToChange,
    handleAmountChange,
    handleSwap,
    currenciesLoading,
    error,
    toCurrencyPrecision,
  };
};
