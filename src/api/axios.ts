import axios from 'axios';
import type { GetCurrenciesResponse, GetCurrencyAPI } from './types';

const apiKey = import.meta.env.VITE_CURRENCY_API_KEY;
const baseUrl = import.meta.env.VITE_BASE_URL;

if (!apiKey) {
  throw new Error('Missing VITE_CURRENCY_API_KEY');
}

if (!baseUrl) {
  throw new Error('Missing VITE_BASE_URL');
}

export const api = axios.create({
  baseURL: baseUrl,
  params: {
    api_key: apiKey,
  },
});

export const getCurrencies = async (): Promise<GetCurrencyAPI[]> => {
  const res = await fetch(`${baseUrl}/currencies?api_key=${apiKey}`);
  const data: GetCurrenciesResponse = await res.json();
  return data.response;
};

export const convertCurrency = async (from: string, to: string, amount: number) => {
  const res = await fetch(`${baseUrl}/convert?api_key=${apiKey}&from=${from}&to=${to}&amount=${amount}`);
  const data = await res.json();
  return data.response.value;
};
