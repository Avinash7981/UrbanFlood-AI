# UrbanFlood AI

[Open the Hyderabad demo](https://urbanflood-avinash7981.onrender.com)

Explore how rainfall, drainage and local flood exposure appear together on a city map. Hyderabad is the pilot city with the most complete sample layers. The national view and other cities have less coverage.

**Educational simulation only.** The maps, alerts and route comparisons do not establish current conditions or safe travel. Follow official local guidance for any emergency.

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
