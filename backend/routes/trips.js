const express = require('express');
const router = express.Router();
const Trip = require('../models/Trip');

// GET all trips (optional ?from=&to= filter)
router.get('/', async (req, res) => {
    try {
        const filter = { active: true };
        if (req.query.from) filter.from = req.query.from.toUpperCase();
        if (req.query.to) filter.to = req.query.to.toUpperCase();
        if (req.query.type) filter.type = req.query.type.toLowerCase();
        const trips = await Trip.find(filter).sort('price');
        res.json(trips);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// GET single trip
router.get('/:tripId', async (req, res) => {
    try {
        const trip = await Trip.findOne({ tripId: req.params.tripId });
        if (!trip) return res.status(404).json({ error: 'Trip not found' });
        res.json(trip);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// POST create trip
router.post('/', async (req, res) => {
    try {
        const trip = new Trip(req.body);
        await trip.save();
        res.status(201).json(trip);
    } catch (err) {
        if (err.code === 11000) return res.status(409).json({ error: 'Trip ID already exists' });
        res.status(400).json({ error: err.message });
    }
});

// PUT update trip
router.put('/:tripId', async (req, res) => {
    try {
        const trip = await Trip.findOneAndUpdate(
            { tripId: req.params.tripId },
            req.body,
            { new: true, runValidators: true }
        );
        if (!trip) return res.status(404).json({ error: 'Trip not found' });
        res.json(trip);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// DELETE trip
router.delete('/:tripId', async (req, res) => {
    try {
        const trip = await Trip.findOneAndDelete({ tripId: req.params.tripId });
        if (!trip) return res.status(404).json({ error: 'Trip not found' });
        res.json({ message: `Trip ${trip.tripId} deleted` });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
