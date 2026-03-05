const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');

// GET all bookings (optionally filter by userEmail)
router.get('/', async (req, res) => {
    try {
        const filter = {};
        if (req.query.email) filter.userEmail = req.query.email;
        const bookings = await Booking.find(filter).sort('-createdAt');
        res.json(bookings);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// GET booked seat numbers for a specific trip + travelDate
// Used by the UI to show real-time unavailable seats
// /api/bookings/seats?tripId=T101&travelDate=2026-03-01
router.get('/seats', async (req, res) => {
    try {
        const { tripId, travelDate } = req.query;
        if (!tripId || !travelDate) {
            return res.status(400).json({ error: 'tripId and travelDate are required' });
        }
        const confirmed = await Booking.find({
            tripId,
            travelDate,
            status: { $ne: 'Cancelled' },
        }).select('seats -_id');

        // Flatten to a unique set of seat numbers (stored as strings, convert to numbers)
        const takenSet = new Set();
        confirmed.forEach(b => {
            (b.seats || []).forEach(s => {
                const n = Number(s);
                if (!isNaN(n)) takenSet.add(n);
            });
        });

        res.json({ takenSeats: [...takenSet] });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// GET single booking by PNR
router.get('/pnr/:pnr', async (req, res) => {
    try {
        const booking = await Booking.findOne({ pnr: req.params.pnr });
        if (!booking) return res.status(404).json({ error: 'Booking not found' });
        res.json(booking);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// GET single booking by ID
router.get('/:id', async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id);
        if (!booking) return res.status(404).json({ error: 'Booking not found' });
        res.json(booking);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// POST create booking
// Checks for seat conflicts before saving (same tripId + travelDate + overlapping seats)
router.post('/', async (req, res) => {
    try {
        const { tripId, travelDate, seats = [] } = req.body;

        if (seats.length > 0 && tripId && travelDate) {
            // Find confirmed bookings for this trip+date that share any of the requested seats
            const conflicting = await Booking.findOne({
                tripId,
                travelDate,
                status: { $ne: 'Cancelled' },
                seats: { $elemMatch: { $in: seats.map(String) } },
            });

            if (conflicting) {
                // Identify which specific seats are taken
                const takenSeats = seats.filter(s =>
                    (conflicting.seats || []).includes(String(s))
                );
                return res.status(409).json({
                    error: 'SEAT_CONFLICT',
                    message: `Seat${takenSeats.length > 1 ? 's' : ''} ${takenSeats.join(', ')} ${takenSeats.length > 1 ? 'are' : 'is'} already booked. Please choose different seats.`,
                    takenSeats,
                });
            }
        }

        const pnr = Math.floor(Math.random() * 9000000000) + 1000000000;
        // Store seats as strings for consistent comparison
        const booking = new Booking({
            ...req.body,
            seats: seats.map(String),
            pnr,
        });
        await booking.save();
        res.status(201).json(booking);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// PATCH cancel booking
router.patch('/:id/cancel', async (req, res) => {
    try {
        const booking = await Booking.findByIdAndUpdate(
            req.params.id,
            { status: 'Cancelled' },
            { new: true }
        );
        if (!booking) return res.status(404).json({ error: 'Booking not found' });
        res.json(booking);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// DELETE booking
router.delete('/:id', async (req, res) => {
    try {
        const booking = await Booking.findByIdAndDelete(req.params.id);
        if (!booking) return res.status(404).json({ error: 'Booking not found' });
        res.json({ message: 'Booking deleted' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
