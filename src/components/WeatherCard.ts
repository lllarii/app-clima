export function showWeather(city: string, temperature: number): void {
  console.log(`A temperatura atual em ${city} é de ${temperature.toFixed(1)} °C`);
}

export function renderWeatherCard(city: string, temperature: number): HTMLElement {
  const card = document.createElement('div');
  card.className = 'weather-card';

  const cityEl = document.createElement('h2');
  cityEl.textContent = city;
  cityEl.className = 'city';

  const tempEl = document.createElement('div');
  tempEl.textContent = `${temperature.toFixed(1)} °C`;
  tempEl.className = 'temperature';

  card.append(cityEl, tempEl);
  return card;
}
