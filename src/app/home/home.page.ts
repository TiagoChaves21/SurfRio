import { Component, OnInit } from '@angular/core';
import { WeatherService, WeatherData } from '../services/weather.service';
import { 
  IonHeader, IonToolbar, IonTitle, IonContent, IonCard, IonCardHeader, 
  IonCardTitle, IonCardContent, IonItem, IonLabel, IonInput, IonButton, 
  IonIcon, IonSpinner 
} from '@ionic/angular/standalone';
import { FormsModule } from '@angular/forms';

// CORREÇÃO: Ícones importados do local correto 'ionicons/icons'
import { cloud, thermometer, water, location } from 'ionicons/icons';

// CORREÇÃO: A função 'addIcons' é importada de '@ionic/angular/standalone'
import { addIcons } from '@ionic/angular/standalone'; 


@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonCard, IonCardHeader, IonCardTitle, IonCardContent,
    IonItem, IonLabel, IonInput, IonButton, IonIcon, IonSpinner,
    FormsModule
  ]
})
export class HomePage implements OnInit {
  city: string = 'São Paulo';
  weather: WeatherData | null = null;
  loading = false;
  error: string = '';

  constructor(private weatherService: WeatherService) {
    // A chamada 'addIcons' em si está correta, mas agora com os imports certos.
    addIcons({ cloud, thermometer, water, location });
  }

  ngOnInit() {
    this.loadWeather();
  }

  loadWeather() {
    this.loading = true;
    this.error = '';
    this.weather = null;

    this.weatherService.getWeather(this.city).subscribe({
      next: (data) => {
        this.weather = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Cidade não encontrada ou erro na API';
        this.loading = false;
      }
    });
  }
}