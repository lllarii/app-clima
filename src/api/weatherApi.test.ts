// src/api/weatherApi.test.ts
import { getCurrentTemperature } from './weatherApi';

jest.mock('openmeteo', () => ({
  fetchWeatherApi: jest.fn()
}));

import { fetchWeatherApi } from 'openmeteo';

describe('getCurrentTemperature', () => {
  const fakeCoords = { latitude: -23.55, longitude: -46.63 };

  beforeEach(() => {
    jest.resetAllMocks();
  });

  it('deve retornar a temperatura quando a API responde com sucesso', async () => {
    const fakeResponse = {
      current: () => ({
        variables: (i: number) => ({ value: () => (i === 0 ? 25.4 : undefined) })
      })
    } as any;

    (fetchWeatherApi as jest.Mock).mockResolvedValueOnce([fakeResponse]);

    const temp = await getCurrentTemperature(fakeCoords);
    expect(temp).toBe(25.4);
    expect(fetchWeatherApi).toHaveBeenCalled();
  });

  it('deve lançar erro quando a resposta vier vazia', async () => {
    (fetchWeatherApi as jest.Mock).mockResolvedValueOnce([]);

    await expect(getCurrentTemperature(fakeCoords)).rejects.toThrow();
    expect(fetchWeatherApi).toHaveBeenCalled();
  });
});
