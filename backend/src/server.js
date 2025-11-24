const express = require('express');
const cors = require('cors');
const path = require('path');
const { seedTrucksIfNeeded } = require('./db');
const trucksRouter = require('./routes/trucks');
const applicationsRouter = require('./routes/applications');

seedTrucksIfNeeded();

const app = express();

const allowedOrigins = ['http://localhost:5173', 'http://127.0.0.1:5173'];

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(null, false);
    }
  })
);

app.use(express.json({ limit: '1mb' }));

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.use('/api/trucks', trucksRouter);
app.use('/api/applications', applicationsRouter);

// Serve static assets if we ever drop a build inside backend/public
const staticDir = path.join(__dirname, '..', 'public');
app.use(express.static(staticDir));

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`API server listening on http://localhost:${PORT}`);
});
