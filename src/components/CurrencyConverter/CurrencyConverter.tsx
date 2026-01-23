import { useConversion } from '../../hooks/useConversion';
import { useConversionHistory } from '../../hooks/useConversionHistory';
import { useCurrencyConverter } from '../../hooks/useCurrencyConverter';
import { CurrencySection } from './CurrencySection/CurrencySection';
import { SwapButton } from './SwapButton/SwapButton';

export const CurrencyConverter = () => {
  const {
    fromCurrency,
    toCurrency,
    amount,
    fromCurrencyOptions,
    toCurrencyOptions,
    handleFromChange,
    handleToChange,
    handleAmountChange,
    handleSwap,
    toCurrencyPrecision,
  } = useCurrencyConverter();
  const { convertedAmount, isLoading } = useConversion({ fromCurrency, toCurrency, amount });

  const { history } = useConversionHistory({
    from: fromCurrency,
    to: toCurrency,
    amount,
    result: convertedAmount,
    precision: toCurrencyPrecision,
    max_history_items: 5,
  });

  const displayValue = isLoading
    ? 'Converting...'
    : convertedAmount !== null
      ? convertedAmount.toFixed(toCurrencyPrecision)
      : '—';

  return (
    <div className='flex flex-col gap-6 p-8 max-w-4xl mx-auto'>
      <h1 className='text-3xl font-bold text-gray-900'>Currency Converter</h1>

      <div className='flex gap-4 items-start'>
        <CurrencySection
          label='From'
          value={fromCurrency}
          options={fromCurrencyOptions}
          onCurrencyChange={handleFromChange}
          amount={amount}
          onAmountChange={handleAmountChange}
          inputLabel='Amount'
        />

        <SwapButton onSwap={handleSwap} />

        <CurrencySection
          label='To'
          value={toCurrency}
          options={toCurrencyOptions}
          onCurrencyChange={handleToChange}
          displayValue={displayValue}
          displayLabel='Converted Amount'
          isDisplayLoading={isLoading}
        />
      </div>

      {history.length > 0 && (
        <div className='mt-6'>
          <h2>Last Conversion</h2>
          <ul>
            {history.map((item) => (
              <li key={item.id}>
                {item.amount} {item.from} {item.result?.toFixed(item.precision)} {item.to}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};
