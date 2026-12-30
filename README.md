# Rental Management Frontend

React/Vite frontend for the Smart Rental Management System.

## Run locally

Start the Spring Boot API first in the backend repository:

```bash
cd ../rental-management-backend
mvn spring-boot:run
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

Click any house card to open its details page. The house list and detail pages
load data from the Spring Boot API.
