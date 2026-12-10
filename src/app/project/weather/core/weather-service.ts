import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Weather_API } from './weather_API';
import { WeatherResponse } from './weather.interface';

@Service()
export class WeatherService {
  private http = inject(HttpClient);

  getWeatherByCity(city?: string) {
    const Url = `${Weather_API.weatherBaseUrl}/forecast.json?key=${Weather_API.weatherApiKey}&q=${city}&days=3&aqi=no&alerts=no`;
    return this.http.get<WeatherResponse>(Url);
  }
}
