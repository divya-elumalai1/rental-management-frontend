# Rental Management Frontend

React frontend for the Smart Rental Management System prototype.

## Run locally

Start the API first in the `rental-management` repository:

```bash
npm install
npm run dev
```

Then start this frontend:

```bash
npm install
npm run dev
```

The frontend expects the API at `http://localhost:3000`.

To use a different API URL, copy `.env.example` to `.env` and update
`VITE_API_URL`.

Frontend API logging is controlled with `VITE_LOG_LEVEL`. Use `debug` during
development and `warn` or `error` for production.

Click any house card to open its details page. The details page currently shows
sample tenant and water-reading data; document links remain unavailable until
document storage is designed.
