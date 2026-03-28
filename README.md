# GalamWatch 🛑⛏️

> An open-data awareness dashboard tracking the environmental impact of **galamsey** (illegal small-scale mining) on Ghana's rivers, forests, and communities.

![GalamWatch](https://img.shields.io/badge/Ghana-Environmental%20Data-b87d35?style=flat-square)
![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js)
![License](https://img.shields.io/badge/license-MIT-green?style=flat-square)

## Features

- 🗺️ **Interactive map** — affected regions and rivers across Ghana, with clickable popups
- 🌊 **River health index** — pollution severity for Pra, Ankobra, Birim, Offin, Tano, and Volta
- 📊 **Trend charts** — reported incidents and land lost from 2019–2024
- 📰 **Live news feed** — Google News RSS, auto-refreshed every hour
- 🌍 **Key stats** — land destroyed, communities impacted, mercury cases, and more

## Stack

| Layer | Tech |
|-------|------|
| Framework | Next.js 14 (App Router) |
| Styling | Tailwind CSS |
| Map | Leaflet.js + react-leaflet |
| Charts | Chart.js + react-chartjs-2 |
| News | Google News RSS → `/api/news` route |
| Fonts | Syne (display) + DM Sans (body) |

## Getting started

```bash
git clone https://github.com/YOUR_USERNAME/galamwatch
cd galamwatch
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

```
app/
  page.tsx              # Main dashboard page
  layout.tsx            # Root layout + metadata
  globals.css           # Global styles + CSS variables
  data.ts               # All data constants (rivers, regions, stats)
  api/
    news/route.ts       # News RSS API route
  components/
    GhanaMap.tsx        # Leaflet interactive map
    RiverHealthPanel.tsx# River pollution index
    TrendChart.tsx      # Incidents/land lost bar chart
    NewsFeed.tsx        # Live news feed
    RegionsPanel.tsx    # Affected regions list
    StatCard.tsx        # Summary stat card
```

## Contributing

Pull requests are welcome! Ways to contribute:

- 📊 Add better data sources (EPA Ghana API, satellite imagery)
- 🗺️ Add more granular map overlays (mining concessions, forest reserves)
- 📱 Improve mobile responsiveness
- 🌐 Add Twi/local language support
- 📸 Add photo documentation section

## Data sources

- [EPA Ghana](https://www.epa.gov.gh/)
- [Rainforest Alliance](https://www.rainforest-alliance.org/)
- [Ghana Statistical Service](https://statsghana.gov.gh/)
- Compiled news reports (2019–2024)

## License

MIT — free to use, fork, and build on.

---

*Built in Ghana. For Ghana.*
