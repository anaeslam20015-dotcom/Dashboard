import { Component, inject, signal } from '@angular/core';
import { WeatherService } from './core/weather-service';
import { WeatherResponse } from './core/weather.interface';
import { InputTextModule } from 'primeng/inputtext';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { DatePipe, SlicePipe } from '@angular/common';

@Component({
  imports: [
    InputTextModule,
    IconFieldModule,
    InputIconModule,
    ProgressSpinnerModule,
    DatePipe,
    SlicePipe,
  ],
  selector: 'app-weather',
  styleUrl: './weather.css',
  templateUrl: './weather.html',
})
export class Weather {
  private weatherService = inject(WeatherService);

  weatherData!: WeatherResponse;
  isLoading = signal<boolean>(true);
  errorMessage = signal<string>('');
  selectedCity = '';

  quickCities = ['Kafr Ekhsha', 'Cairo', 'Tanta', 'Dubai', 'London'];

  ngOnInit(): void {
    this.loadWeather('Kafr Ekhsha');
  }

  loadWeather(city: string): void {
    if (!city.trim()) return;
    this.selectedCity = city;
    this.isLoading.set(true);
    this.errorMessage.set('');
    this.weatherService.getWeatherByCity(city).subscribe({
      next: (data: any) => {
        this.weatherData = data;
        this.isLoading.set(false);
      },
      error: () => {
        this.errorMessage.set('City not found or a connection error occurred.');
        this.isLoading.set(false);
      },
    });
  }
}
