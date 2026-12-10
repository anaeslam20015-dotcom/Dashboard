import { Component, computed, inject, signal } from '@angular/core';
import { MarketService } from '../markets/core/market-service';
import { DatePipe, DecimalPipe, NgClass, UpperCasePipe } from '@angular/common';
import { CryptoService } from '../crypto/core/crypto-service';
import { WeatherService } from '../weather/core/weather-service';
import { WeatherResponse } from '../weather/core/weather.interface';
import { RouterLink } from '@angular/router';
import { NewsService } from '../news/core/news-service';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { forkJoin } from 'rxjs';

@Component({
  imports: [DecimalPipe, DatePipe, UpperCasePipe, NgClass, RouterLink, ProgressSpinnerModule],
  selector: 'app-overveiw',
  styleUrl: './overveiw.css',
  templateUrl: './overveiw.html',
})
export class Overveiw {
  market = inject(MarketService);
  crypto = inject(CryptoService);
  Weather = inject(WeatherService);
  News = inject(NewsService);

  Amount = signal<number>(1);
  swap = signal<boolean>(true);
  coin = this.crypto.coins();
  cairoWeather = signal<WeatherResponse | null>(null);
  isLoading = signal<boolean>(false);
  errorMessage = signal<string>('');

  ngOnInit(): void {
    this.isLoading.set(true);
    this.errorMessage.set('');

    forkJoin({
      markets: this.market.getMarkets(),
      crypto: this.crypto.getCrypto(),
      weather: this.Weather.getWeatherByCity('cairo'),
      news: this.News.getNews('top'),
    }).subscribe({
      next: (data) => {
        this.cairoWeather.set(data.weather);
        this.isLoading.set(false);
      },
      error: () => {
        this.errorMessage.set('Failed to load data. Please check your connection and try again.');
        this.isLoading.set(false);
      },
    });
  }
  
  USD = computed(() => {
    return this.market.ratesList().find((item) => item.code === 'USD');
  });
  EGP = computed(() => {
    return this.market.ratesList().find((item) => item.code === 'EGP');
  });

  Bitcoin = computed(() => {
    return this.crypto.coins().find((item) => item.name === 'Bitcoin');
  });

  topCoins = computed(() => {
    return this.crypto.coins().slice(0, 4);
  });

  topCurrencies = computed(() => {
    const currencies = this.market.ratesList();
    const selectedCodes = ['AED', 'DZD', 'LBP', 'EGP'];
    return currencies.filter((currency) => selectedCodes.includes(currency.code));
  });

  latestNews = computed(() => {
    return this.News.News().slice(0, 3);
  });

  OnSwap() {
    this.swap.set(!this.swap());
  }
}
