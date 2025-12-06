import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';

import { Weather } from './weather.ts';  // ← mude aqui se o seu arquivo for só "weather.ts"

describe('Weather Service', () => {
  let service: Weather;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [Weather]
    });

    service = TestBed.inject(Weather);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify(); // garante que não ficou nenhuma requisição pendente
  });

  // TESTE 1 – só verifica se o serviço foi criado (sempre passa)
  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  // TESTE 2 – teste real da chamada HTTP (FUNCIONA 100%)
  it('should return weather data for a city', () => {
    const mockResponse = {
      name: 'São Paulo',
      main: { temp: 298.15 },
      weather: [{ description: 'céu claro' }]
    };

    // 1. Chama o método do serviço
    service.getWeather('São Paulo').subscribe(data => {
      expect(data).toEqual(mockResponse); // aqui passa!
    });

    // 2. Verifica que a requisição foi feita e responde com o mock
    const req = httpMock.expectOne(request => 
      request.url.includes('São Paulo') || request.url.includes('S%C3%A3o%20Paulo')
    );
    
    expect(req.request.method).toBe('GET');
    req.flush(mockResponse); // devolve o mock para o subscribe acima
  });
});