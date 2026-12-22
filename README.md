# B.C. Fishing Forecast

[Open the map and forecast](https://evanburkosky.github.io/bc-fishing-forecast/) · [Current edition](https://evanburkosky.github.io/bc-fishing-forecast/edition.json)

Choose a species, fishing method, dates and search area to explore the B.C. coast. The map shows the forecast issue date. The outlook archive groups past forecasts by their original issue dates.

## Publishing

GitHub Pages serves the map, forecast data, record searches and the other public pages from the project directory. All navigation is relative. GitHub Actions builds on changes to main, on manual runs and at 03:23, 15:23, 19:23 and 23:23 UTC. A later run can pick up a delayed edition.

The existing forecast service generates the daily model. The build reads its public data without credentials. It checks the forecast date and schema, wind and wave coverage, fishery IDs, warning dates and archived records. The workflow commits validated public records and edition metadata when they change. The four generated data scripts are included only in the Pages deployment. A failed build leaves the last successful deployment online.

## Private features

New plans on the GitHub site are stored in the current browser. Private logbooks and signed-in plans open the existing account service in a separate tab. CSV testing on the GitHub site runs locally in the browser. Personal catches, account records, sign-in details, model training files and private service configuration are excluded from this repository.

## Local build

Use Python 3.11+ with a current time zone database and Node 22+. Internet access to the public forecast feed is required during the build.

```sh
python3 tools/refresh.py --output public
node tools/verify.mjs
python3 -m http.server 8787 --bind 127.0.0.1 --directory public
```

## Sources

The [map sources](https://evanburkosky.github.io/bc-fishing-forecast/map-sources.html) page lists data providers, coverage, notices and source downloads. For decisions at sea, consult current official charts, notices, marine weather and fishery openings.

