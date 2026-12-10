export interface MarketResponse {
  result: string;
  base_code: string;
  time_last_update_utc: string;
  time_next_update_utc: string;
  rates: {
    [currency: string]: number;
  };
}

export interface CurrencyRateRow {
  code: string;
  name: string;
  rate: number;
  valueFor100: number;
  flagUrl: string;
}
