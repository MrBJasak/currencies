import { render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import * as axiosModule from '../../api/axios';
import { CurrencyConverter } from './CurrencyConverter';

vi.mock('../../api/axios');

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

describe('CurrencyConverter', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(axiosModule.getCurrencies).mockResolvedValue(mockCurrencies);
  });

  it('should render the component', async () => {
    vi.mocked(axiosModule.convertCurrency).mockResolvedValue(0.85);

    render(<CurrencyConverter />);

    expect(screen.getByText('Currency Converter')).toBeInTheDocument();
    expect(screen.getByText('From')).toBeInTheDocument();
    expect(screen.getByText('To')).toBeInTheDocument();
  });

  it('should display converted amount with correct precision', async () => {
    vi.mocked(axiosModule.convertCurrency).mockResolvedValue(123.45);

    render(<CurrencyConverter />);

    // Wait for currencies to load and amount input to appear
    await waitFor(
      () => {
        expect(screen.getByDisplayValue('1')).toBeInTheDocument();
      },
      { timeout: 3000 },
    );

    // Wait for conversion to complete
    await waitFor(
      () => {
        expect(screen.getByDisplayValue('123.45')).toBeInTheDocument();
      },
      { timeout: 3000 },
    );
  });

  it('should show em dash initially before conversion', async () => {
    // Delay the conversion response
    vi.mocked(axiosModule.convertCurrency).mockImplementation(
      () => new Promise((resolve) => setTimeout(() => resolve(100), 1000)),
    );

    render(<CurrencyConverter />);

    // Wait for component to render
    await waitFor(() => {
      expect(screen.getByDisplayValue('1')).toBeInTheDocument();
    });

    // Initially should show em dash while loading
    expect(screen.getByDisplayValue('—')).toBeInTheDocument();
  });

  it('should display converted value after loading', async () => {
    vi.mocked(axiosModule.convertCurrency).mockResolvedValue(85.5);

    render(<CurrencyConverter />);

    await waitFor(
      () => {
        expect(screen.getByDisplayValue('1')).toBeInTheDocument();
      },
      { timeout: 3000 },
    );

    await waitFor(
      () => {
        expect(screen.getByDisplayValue('85.50')).toBeInTheDocument();
      },
      { timeout: 3000 },
    );
  });
});
