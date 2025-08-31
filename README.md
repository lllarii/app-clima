# App Clima (Open‑Meteo + Vite + TypeScript)

Aplicativo de previsão do tempo em TypeScript que permite inserir múltiplas cidades e exibir a temperatura atual para cada uma, em cartões lado a lado (grid responsivo), usando a API Open‑Meteo (sem chave).

## Visão geral
- Entrada de múltiplas cidades via textarea (separadas por vírgula, ponto e vírgula ou quebra de linha)
- Busca paralela da temperatura atual para cada cidade usando o SDK oficial da Open‑Meteo
- Exibição em cartões lado a lado (layout em grid responsivo)
- Estrutura em TypeScript, bundling e dev server com Vite
- Base de testes com Jest/ts‑jest (teste de API mockando o módulo `openmeteo`)

Observações importantes
- O projeto inclui um dicionário simples de cidades conhecidas para obter coordenadas. Caso a cidade não esteja no dicionário, é usado um fallback (0,0) apenas para demonstração. Para uso real, substitua por um serviço de geocodificação.
- Atualmente é exibida somente a temperatura. Vento e umidade podem ser adicionados conforme melhorias futuras.

## Requisitos
- Node.js 18 ou superior
- npm (ou Yarn/Pnpm)

## Instalação
1. Instale as dependências:
   - npm: `npm install`
2. Inicie o servidor de desenvolvimento:
   - npm: `npm run dev`
3. Abra o endereço exibido no terminal (ex.: `http://localhost:5173`).

## Guia de uso
1. Na página, utilize o campo de texto para digitar uma ou várias cidades.
   - Separe as cidades por vírgula, ponto e vírgula ou quebras de linha.
   - Exemplo: `São Paulo, Rio de Janeiro` ou em linhas diferentes.
2. Clique em "Buscar".
3. Os cartões com a temperatura atual serão exibidos lado a lado (grid). Em dispositivos menores, o grid se adapta para 1–2 colunas.

## Exemplo de resultado (visual)
- São Paulo — 24.3 °C
- Rio de Janeiro — 26.1 °C
- Curitiba — 19.8 °C

Os cartões aparecem em um grid responsivo, lado a lado quando o espaço permite.

## Funcionalidades atuais
- Suporte a múltiplas cidades (entrada única)
- Busca paralela com Promise.allSettled
- Exibição em cartões (grid responsivo)
- Integração com Open‑Meteo via SDK
- Projeto em TypeScript, com Vite para desenvolvimento e build
- Teste unitário da API mockando `openmeteo`

## Limitações atuais
- Sem geocodificação real (uso de dicionário simples e fallback 0,0)
- Apenas temperatura (sem vento/umidade)
- Sem persistência/registro em arquivo no front-end
- Mensagens de erro minimalistas no UI (falhas são ignoradas no grid simplificado)

## Melhorias futuras
- Geocoding real para converter nomes de cidades em latitude/longitude
- Incluir velocidade do vento e umidade na mesma chamada (current: temperature_2m, wind_speed_10m, relative_humidity_2m)
- Exibir estados de carregamento/erro por cartão
- Evitar duplicatas e manter ordenação consistente
- Cache de resultados e/ou debounce de busca
- Registro/persistência (ex.: backend Node para logs)

## Scripts disponíveis
- `npm run dev` — Inicia o servidor de desenvolvimento do Vite
- `npm run build` — Gera build de produção em `dist/`
- `npm run preview` — Servidor local para pré-visualizar o build
- `npm run lint` — Checagem de tipos com TypeScript (sem emissão de arquivos)

## Testes
- Executar diretamente: `npx jest`
- O teste de API (`src/api/weatherApi.test.ts`) usa `jest.mock('openmeteo')` para simular `fetchWeatherApi`.

## Tecnologias
- TypeScript
- Vite
- Open‑Meteo (SDK oficial `openmeteo`)
- Jest + ts‑jest

## Estrutura (principais arquivos)
- `index.html` — página com textarea e botão de busca
- `src/main.ts` — bootstrap da app
- `src/App.ts` — fluxo principal (múltiplas cidades, grid e integração com a API)
- `src/components/WeatherCard.ts` — componente de cartão de clima
- `src/components/CityInput.ts` — utilitários de entrada (exemplos)
- `src/api/weatherApi.ts` — integração com Open‑Meteo via SDK
- `src/styles/main.css` — estilos (controles e grid)
- `src/utils/formatDate.ts` — util de data (exemplo)
- `src/types/weather.ts` — tipos de coordenadas

## Notas sobre a API
- A Open‑Meteo não requer chave de API
- Documentação: https://open-meteo.com/

## Licença
Uso educacional/exercício. Ajuste conforme a necessidade do seu projeto.