import { getCurrentTemperature } from './api/weatherApi';
import { renderWeatherCard } from './components/WeatherCard';
import './styles/main.css';

// Mapa simples de cidades conhecidas (normalizadas) -> coordenadas
const CITY_COORDS: Record<string, { latitude: number; longitude: number }> = {
  'sao paulo': { latitude: -23.55052, longitude: -46.633308 },
  'rio de janeiro': { latitude: -22.9068, longitude: -43.1729 },
  'brasilia': { latitude: -15.793889, longitude: -47.882778 },
  'salvador': { latitude: -12.9777, longitude: -38.5016 },
  'belo horizonte': { latitude: -19.9167, longitude: -43.9345 },
  'porto alegre': { latitude: -30.0346, longitude: -51.2177 },
  'curitiba': { latitude: -25.4284, longitude: -49.2733 },
  'recife': { latitude: -8.0476, longitude: -34.8770 },
  'fortaleza': { latitude: -3.7319, longitude: -38.5267 }
};

function normalizeCityName(name: string): string {
  return name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

function getCoordsForCity(city: string): { latitude: number; longitude: number } {
  const key = normalizeCityName(city);
  return CITY_COORDS[key] ?? { latitude: 0, longitude: 0 };
}

function ensureCardsGrid(container: Element): HTMLElement {
  let grid = document.getElementById('cards-grid');
  if (!grid) {
    grid = document.createElement('div');
    grid.id = 'cards-grid';
    grid.className = 'cards-grid';
    container.appendChild(grid);
  }
  return grid;
}

async function App(): Promise<void> {
  const container = document.querySelector('.container')!;
  const input = document.getElementById('city-input') as HTMLInputElement;
  const btn = document.getElementById('search-btn') as HTMLButtonElement;

  const grid = ensureCardsGrid(container);

  btn.addEventListener('click', async () => {
    const raw = input.value || '';
    const cities = raw
      .split(/[\n,;]+/)
      .map((s) => s.trim())
      .filter(Boolean);

    if (cities.length === 0) {
      grid.innerHTML = '';
      return;
    }

    // Limpa grid e inicia busca paralela
    grid.innerHTML = '';

    const tasks = cities.map(async (city) => {
      const coords = getCoordsForCity(city);
      const temp = await getCurrentTemperature(coords);
      return { city, temp };
    });

    const results = await Promise.allSettled(tasks);

    results.forEach((res) => {
      if (res.status === 'fulfilled') {
        const { city, temp } = res.value;
        grid.appendChild(renderWeatherCard(city, temp));
      }
      // Erros são ignorados neste fluxo simplificado; poderiam gerar um card de erro
    });
  });
}

App();
