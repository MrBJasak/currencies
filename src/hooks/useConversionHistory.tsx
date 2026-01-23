import { useEffect, useState } from 'react';

interface ConversionHistoryItem {
  id: number;
  from: string;
  to: string;
  amount: string;
  result: number | null;
  precision: number;
}

interface useConversionHistoryParams {
  from: string;
  to: string;
  amount: string;
  result: number | null;
  precision: number;
  max_history_items: number;
}
export const useConversionHistory = ({
  from,
  to,
  amount,
  result,
  precision,
  max_history_items = 5,
}: useConversionHistoryParams) => {
  const [history, setHistory] = useState<ConversionHistoryItem[]>([]);

  useEffect(() => {
    setHistory((prev) => {
      const newHistoryItem: ConversionHistoryItem = {
        id: Date.now(),
        from,
        to,
        amount,
        precision,
        result,
      };
      const next = [newHistoryItem, ...prev];
      return next.slice(0, max_history_items);
    });
  }, [from, to, amount, result, precision, max_history_items]);
  return { history };
};
