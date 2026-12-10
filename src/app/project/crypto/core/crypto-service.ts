import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, tap } from 'rxjs';
import { CryptoCoin } from './crypto.interface';

@Injectable({
  providedIn: 'root',
})
export class CryptoService {
  private http = inject(HttpClient);
  private apiUrl =
    'https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=250&page=1&sparkline=true&price_change_percentage=24h,7d';

  coins = signal<CryptoCoin[]>([]);

  getCrypto(): Observable<CryptoCoin[]> {
    if (this.coins().length > 0) {
      return of(this.coins());
    }
    return this.http.get<CryptoCoin[]>(this.apiUrl).pipe(tap((data) => this.coins.set(data)));
  }
}
