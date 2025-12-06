import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

export interface WeatherData {
  name: string;
  main: {
    temp: number;
    feels_like: number;
    temp_min: number;
    temp_max: number;
    humidity: number;
  };
  weather: Array<{
    description: string;
    icon: string;
  }>;
  sys: {
    country: string;
  };
}

@Injectable({
  providedIn: 'root'
})
export class WeatherService {
private apiKey = '936069c2cde5e5cc9bafaf8c146c8a33';

  private apiUrl = 'https://api.openweathermap.org/data/2.5/weather';

  constructor(private http: HttpClient) { }

  getWeather(city: string) {
    return this.http.get<WeatherData>(this.apiUrl, {
      params: {
        q: city,
        appid: this.apiKey,
        units: 'metric',
        lang: 'pt_br'
      }
    });
  }
}