const express = require('express');
const path = require('path');

const app = express();
const port = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));

const SAMPLE_FLIGHTS = [
  {
    flightNumber: 'AA1042',
    airline: 'American Airlines',
    origin: { code: 'DFW', city: 'Dallas/Fort Worth', gate: 'D22', terminal: 'D' },
    destination: { code: 'JFK', city: 'New York', gate: 'B14', terminal: '8' },
    status: 'In Air',
    departureTime: '09:15 AM',
    arrivalTime: '01:40 PM',
    progress: 62
  },
  {
    flightNumber: 'DL418',
    airline: 'Delta Air Lines',
    origin: { code: 'ATL', city: 'Atlanta', gate: 'A12', terminal: 'S' },
    destination: { code: 'LAX', city: 'Los Angeles', gate: '24A', terminal: '2' },
    status: 'On Time',
    departureTime: '11:30 AM',
    arrivalTime: '01:25 PM',
    progress: 0
  },
  {
    flightNumber: 'UA789',
    airline: 'United Airlines',
    origin: { code: 'ORD', city: 'Chicago', gate: 'C18', terminal: '1' },
    destination: { code: 'SFO', city: 'San Francisco', gate: 'F5', terminal: '3' },
    status: 'Delayed',
    departureTime: '02:45 PM',
    arrivalTime: '05:15 PM',
    progress: 0
  },
  {
    flightNumber: 'WN2210',
    airline: 'Southwest Airlines',
    origin: { code: 'DAL', city: 'Dallas Love Field', gate: '11', terminal: '1' },
    destination: { code: 'DEN', city: 'Denver', gate: 'C34', terminal: 'Main' },
    status: 'Landed',
    departureTime: '07:00 AM',
    arrivalTime: '08:10 AM',
    progress: 100
  }
];

app.get('/api/flights', async (req, res) => {
  const query = (req.query.q || '').trim().toUpperCase();

  if (process.env.FLIGHT_API_KEY && query) {
    try {
      const apiUrl = `http://api.aviationstack.com/v1/flights?access_key=${process.env.FLIGHT_API_KEY}&flight_iata=${encodeURIComponent(query)}`;
      const response = await fetch(apiUrl);
      const data = await response.json();

      if (data.data && data.data.length > 0) {
        const mapped = data.data.slice(0, 5).map((f) => ({
          flightNumber: f.flight?.iata || query,
          airline: f.airline?.name || 'Unknown Airline',
          origin: {
            code: f.departure?.iata || '---',
            city: f.departure?.airport || 'Origin',
            gate: f.departure?.gate || 'TBD',
            terminal: f.departure?.terminal || '-'
          },
          destination: {
            code: f.arrival?.iata || '---',
            city: f.arrival?.airport || 'Destination',
            gate: f.arrival?.gate || 'TBD',
            terminal: f.arrival?.terminal || '-'
          },
          status: f.flight_status ? f.flight_status.replace('_', ' ').toUpperCase() : 'SCHEDULED',
          departureTime: f.departure?.scheduled
            ? new Date(f.departure.scheduled).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            : 'TBD',
          arrivalTime: f.arrival?.scheduled
            ? new Date(f.arrival.scheduled).toLocaleTimeString([], { hour: '2-di/Users/princessmazagwu/flight-tracker-app/server.jsgit', minute: '2-digit' })
            : 'TBD',
          progress: f.flight_status === 'landed' ? 100 : f.flight_status === 'active' ? 50 : 0
        }));
        return res.json({ source: 'live', flights: mapped });
      }
    } catch (err) {
      console.error('Live API lookup failed, falling back to sample data:', err.message);
    }
  }

  const results = query
    ? SAMPLE_FLIGHTS.filter(
        (f) =>
          f.flightNumber.includes(query) ||
          f.origin.code.includes(query) ||
          f.destination.code.includes(query) ||
          f.airline.toUpperCase().includes(query)
      )
    : SAMPLE_FLIGHTS;

  res.json({ source: 'sample', flights: results });
});

app.listen(port, () => {
  console.log(`Flight tracker running on port ${port}`);
});