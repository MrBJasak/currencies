export interface GetCurrencyAPI {
  id: number;
  name: string;
  short_code: string;
  code: string;
  precision: number;
  subunit: number;
  symbol: string;
  symbol_first: boolean;
  decimal_mark: string;
  thousands_separator: string;
}

export interface GetCurrenciesResponse {
  meta: {
    code: number;
    disclaimer: string;
  };
  response: GetCurrencyAPI[];
}

export interface ConversionCurrencyAPI {
  meta: {
    code: number;
    disclaimer: string;
  };
  response: {
    timestamp: number;
    date: string;
    from: string;
    to: string;
    amount: number;
    value: number;
  };
  timestamp: number;
  date: string;
  from: string;
  to: string;
  amount: number;
  value: number;
}
