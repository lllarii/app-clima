export function promptCity(): string {
  const city = prompt('Digite o nome da cidade:');
  if (!city) throw new Error('Cidade não informada');
  return city;
}

export function renderCityInput(): HTMLInputElement {
  const input = document.createElement('input');
  input.id = 'city-input';
  input.placeholder = 'Digite uma cidade';
  input.className = 'input'; // Você poderá definir .input no CSS
  return input;
}

export function renderSearchButton(): HTMLButtonElement {
  const btn = document.createElement('button');
  btn.id = 'search-btn';
  btn.textContent = 'Buscar';
  btn.className = 'btn';
  return btn;
}
