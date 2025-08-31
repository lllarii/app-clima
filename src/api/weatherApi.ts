import { fetchWeatherApi } from 'openmeteo';

interface WeatherParams {
  latitude: number;
  longitude: number;
}

export async function getCurrentTemperature(coords: WeatherParams): Promise<number> {
  if (!Number.isFinite(coords.latitude) || !Number.isFinite(coords.longitude)) {
    throw new Error('Coordenadas inválidas');
  }

  const url = 'https://api.open-meteo.com/v1/forecast';
  const params = {
    latitude: [coords.latitude],
    longitude: [coords.longitude],
    current: 'temperature_2m'
  } as const;

  const responses = await fetchWeatherApi(url, params);
  const response = responses?.[0];
  if (!response) throw new Error('Resposta vazia da Open-Meteo');

  const current = response.current?.();
  if (!current) throw new Error('Bloco "current" ausente na resposta');

  const temperature = current.variables?.(0)?.value?.();
  if (typeof temperature !== 'number' || Number.isNaN(temperature)) {
    throw new Error('Temperatura ausente ou inválida na resposta');
  }

  return temperature;
}
