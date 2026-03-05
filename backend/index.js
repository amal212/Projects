require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const usersRouter = require('./routes/users');
const stationsRouter = require('./routes/stations');
const tripsRouter = require('./routes/trips');
const bookingsRouter = require('./routes/bookings');
const adminLogsRouter = require('./routes/adminLogs');

const app = express();
const PORT = process.env.PORT || 5000;

// Build the full URI with the correct DB name from .env
const MONGO_URI = process.env.MONGO_URI;
const MONGO_DB = process.env.MONGO_DB || 'imca';

if (!MONGO_URI) {
    console.error('❌ MONGO_URI is not set in backend/.env — cannot start');
    process.exit(1);
}

const FULL_URI = MONGO_URI.endsWith('/') ? `${MONGO_URI}${MONGO_DB}` : `${MONGO_URI}/${MONGO_DB}`;

app.use(cors());
app.use(express.json());

// ── Routes ──────────────────────────────────────────────
app.use('/api/users', usersRouter);
app.use('/api/stations', stationsRouter);
app.use('/api/trips', tripsRouter);
app.use('/api/bookings', bookingsRouter);
app.use('/api/admin-logs', adminLogsRouter);

// Health / connection-test route
app.get('/', (req, res) => {
    const dbState = mongoose.connection.readyState;
    const states = { 0: 'disconnected', 1: 'connected', 2: 'connecting', 3: 'disconnecting' };
    res.json({
        status: 'ok',
        db: states[dbState] || 'unknown',
        dbName: MONGO_DB,
        endpoints: [
            'POST /api/users/register',
            'POST /api/users/login',
            'GET  /api/users',
            'GET  /api/stations',
            'GET  /api/trips?from=DEL&to=BOM',
            'GET  /api/bookings?email=you@example.com',
            'GET  /api/admin-logs',
        ]
    });
});

// ── Connect & Start ──────────────────────────────────────
mongoose.connect(FULL_URI, {
    serverSelectionTimeoutMS: 10000,   // fail fast if Atlas is unreachable
    socketTimeoutMS: 45000,
})
    .then(() => {
        console.log(`✅ Connected to MongoDB Atlas  →  db: "${MONGO_DB}"`);
        app.listen(PORT, () => {
            console.log(`🚀 Backend running at http://localhost:${PORT}`);
        });
    })
    .catch((err) => {
        console.error('\n❌ MongoDB connection FAILED');
        console.error('   Reason :', err.message);
        console.error('\n   ── Fix: Add your IP to Atlas Network Access ──────────────');
        console.error('   1. Go to  https://cloud.mongodb.com');
        console.error('   2. Left sidebar → Security → Network Access');
        console.error('   3. Click "ADD IP ADDRESS" → "Allow access from anywhere" → Confirm');
        console.error('   4. Wait ~30 seconds, then restart the backend');
        console.error('   ───────────────────────────────────────────────────────────\n');
        process.exit(1);
    });

