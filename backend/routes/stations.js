const express = require('express');
const router = express.Router();
const Station = require('../models/Station');

// GET all stations
router.get('/', async (req, res) => {
    try {
        const stations = await Station.find().sort('code');
        res.json(stations);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// GET active stations only
router.get('/active', async (req, res) => {
    try {
        const stations = await Station.find({ active: true }).sort('name');
        res.json(stations);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// POST create station
router.post('/', async (req, res) => {
    try {
        const station = new Station(req.body);
        await station.save();
        res.status(201).json(station);
    } catch (err) {
        if (err.code === 11000) return res.status(409).json({ error: 'Station code already exists' });
        res.status(400).json({ error: err.message });
    }
});

// PATCH toggle active status
router.patch('/:code/toggle', async (req, res) => {
    try {
        const station = await Station.findOne({ code: req.params.code.toUpperCase() });
        if (!station) return res.status(404).json({ error: 'Station not found' });
        station.active = !station.active;
        await station.save();
        res.json(station);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// DELETE station
router.delete('/:code', async (req, res) => {
    try {
        const station = await Station.findOneAndDelete({ code: req.params.code.toUpperCase() });
        if (!station) return res.status(404).json({ error: 'Station not found' });
        res.json({ message: `Station ${station.code} deleted` });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
