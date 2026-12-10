import { HttpClient } from '@angular/common/http';
import { computed, inject, Service, signal } from '@angular/core';
import { of, tap } from 'rxjs';
import { CurrencyRateRow, MarketResponse } from './market-interface';

@Service()
export class MarketService {
  private http = inject(HttpClient);
  private apiUrl = 'https://open.er-api.com/v6/latest/USD';

  market = signal<MarketResponse | null>(null);

  ratesList = computed<CurrencyRateRow[]>(() => {
    const data = this.market();
    if (!data) return [];
    const displayNames = new Intl.DisplayNames(['en'], { type: 'currency' });
    return Object.entries(data.rates).map(([code, rate]) => {
      let fullName = code;
      try {
        fullName = displayNames.of(code) ?? code;
      } catch {
        fullName = code;
      }
      const countryCode = code.slice(0, 2).toLowerCase();
      return {
        code,
        name: fullName,
        rate,
        valueFor100: rate * 100,
        flagUrl: `https://flagcdn.com/w40/${countryCode}.png`,
      };
    });
  });

  getMarkets() {
    const cached = this.market();
    if (cached) {
      return of(cached);
    }
    return this.http.get<MarketResponse>(this.apiUrl).pipe(
      tap((data) => {
        this.market.set(data);
      }),
    );
  }
}
