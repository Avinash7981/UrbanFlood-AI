# UrbanFlood AI

[Open the Hyderabad demo](https://urbanflood-avinash7981.onrender.com)

Explore rainfall, drainage and flood exposure in Hyderabad. This pilot city has the most complete sample layers.

![UrbanFlood AI — The Hyderabad dashboard combines a city map, sample weather and model indicators.](docs/screenshots/urbanflood-ai.png)

*The Hyderabad dashboard combines a city map, sample weather and model indicators.*

**Educational simulation only.** The maps, alerts and route comparisons do not establish current conditions or safe travel. Follow official local guidance for any emergency.

## Technology stack

| Layer | Technology | Role |
| --- | --- | --- |
| Web application | Next.js 16, React 19, TypeScript and Tailwind CSS 4 | Serve the dashboard and weather endpoint on Render |
| Maps and charts | MapLibre, react-map-gl, Turf and Recharts | Display geographic layers, spatial comparisons and rainfall series |
| Weather | Open-Meteo and sample data | Supply hourly values with a visible source label |
| Server prototype | FastAPI, PostGIS, GeoPandas, Shapely and NetworkX | Process spatial data and road networks separately |
| Tests | Jest | Check the application logic with repeatable examples |

## How it works

The [weather route](urbanflood-ai/src/app/api/weather/[city]/route.ts) requests data for the selected city. Check the source label before interpreting a chart. Sample rainfall can appear when the provider is unavailable or has reached its quota.

In [the service directory](urbanflood-ai/src/lib/services), `risk-engine.ts` calculates risk and `alert-engine.ts` determines alert levels. The infrastructure exposure and routing modules explore which assets or route segments overlap modeled hazards. Other cities may have fewer configured layers than Hyderabad.

## Explore the demo

1. Start in **Command Center** and inspect the Hyderabad map.
2. Open **Rainfall & Forecast** to check the data source. The server requests Open-Meteo weather. If the request fails, the Hyderabad page labels its bundled rainfall example.
3. Compare **Flood Nowcast** and **Historical Events**. The historical examples and model outputs are illustrative.

## Run the hosted configuration locally

Use Node.js 22 and npm from the repository root.

```sh
cd urbanflood-ai
npm ci
npm run build -- --webpack
npm start
```

Open [localhost](http://localhost:3000/). For development use `npm run dev`. The Next.js application includes its weather route, client-side risk calculations and bundled city layers. Map tiles and weather requests depend on external services.

## Optional geospatial backend

The separate Python service in `urbanflood-backend/` uses FastAPI and PostGIS. The public demo runs without it. Set `NEXT_PUBLIC_API_URL` to your own API base including `/api/v1` and `NEXT_PUBLIC_TERRAIN_URL` to a raster tile template before building if you have those services. Terrain queries and server-side drainage tracing require those additional resources.

Keep database credentials outside Git. Use a private environment configuration and review data import scripts before running them.

## Checks and troubleshooting

From the repository root run `cd urbanflood-ai` and `npx jest --runInBand`. In the browser select Hyderabad, check that the rainfall series has hourly values, then open Historical Events and review the five examples. If the map is blank, check WebGL and tile requests separately from the weather endpoint. A working chart can still be showing sample values.
