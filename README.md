# AeroVista Flight Status

A lightweight, zero-cost flight status monitoring web application built with Node.js and Express, deployed to Microsoft Azure App Service via automated GitHub Actions CI/CD pipelines.

**Live Demo:** [https://aerovista-flight-status-hshza3d6cpg4bfav.westus3-01.azurewebsites.net/](https://aerovista-flight-status-hshza3d6cpg4bfav.westus3-01.azurewebsites.net/)

---

## Overview

AeroVista provides a fast, queryable flight departure and arrival board designed to operate at near-zero infrastructure cost. Rather than requiring recurring cloud databases or paid aviation API subscriptions, the application uses a deterministic sample-data fallback mode (with optional live API key support) and browser `localStorage` persistence for user watchlists.

This architecture serves as the v1 prototype for **Open Civic Telemetry**, exploring how low-overhead, self-hostable monitoring tools can help resource-constrained organizations track public infrastructure feeds without recurring cloud bills.

## Key Features

* **Multi-Parameter Flight Search (`/api/flights`):** Query flights in real time by **airline**, **airport IATA code** (origin or destination), or **flight number**.
* **Zero-Cost Data Fallback Mode:** Runs out of the box using structured sample telemetry (simulating on-time, delayed, boarding, and gate-change states), with optional `FLIGHT_API_KEY` environment variable support for external live feeds.
* **Database-Free Watchlist Persistence:** Uses client-side `localStorage` so users can pin and track flights across sessions with zero backend storage overhead.
* **Automated CI/CD with OIDC:** Every push to `main` triggers a GitHub Actions workflow that validates routes and deploys directly to Azure App Service using OpenID Connect (OIDC) authentication—no stored static cloud credentials.

## Tech Stack

* **Backend:** Node.js, Express
* **Frontend:** HTML5, CSS3, Vanilla JavaScript (`localStorage`)
* **Cloud Hosting:** Microsoft Azure App Service (Linux F1 Free Tier)
* **CI/CD & Auth:** GitHub Actions, OIDC with User-Assigned Managed Identity

## Repository Structure

```text
aerovista-flight-status/
├── .github/workflows/   # Automated Azure deployment pipeline (OIDC)
├── public/
│   ├── index.html       # Flight status board UI
│   ├── styles.css       # Light-theme (#f8fafc) layout & status badges
│   └── app.js           # Client-side search, API calls & localStorage watchlist
├── server.js            # Express server, /api/flights endpoint & sample data fallback
├── package.json         # Dependencies and start scripts
└── README.md            # Project documentation
```

## Local Setup

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/pmzgwu78/aerovista-flight-status.git](https://github.com/pmzgwu78/aerovista-flight-status.git)
   cd aerovista-flight-status
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the application:**
   ```bash
   npm start
   ```
   The server will start locally at `http://localhost:3000` in sample-data mode by default.

4. *(Optional)* **Connect a live aviation API:**
   Set the `FLIGHT_API_KEY` environment variable before starting the server if you want to switch from sample data to a live provider:
   ```bash
   export FLIGHT_API_KEY="your_api_key_here"
   npm start
   ```

## API Reference

### `GET /api/flights`
Returns filtered flight records matching query parameters.

| Parameter | Type | Description | Example |
| :--- | :--- | :--- | :--- |
| `airline` | string | Filter by airline name or carrier code | `?airline=Delta` |
| `iata` | string | Filter by origin or destination airport IATA code | `?iata=DFW` |
| `flight` | string | Filter by specific flight number | `?flight=AA104` |

## License

Open-source under the [MIT License](LICENSE).
